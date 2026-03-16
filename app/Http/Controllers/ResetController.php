<?php

namespace App\Http\Controllers;

use App\Models\Remember;
use Illuminate\Http\Request;
use PDO;

class ResetController extends Controller
{
    //
    public function reset($token){

        // 1. Localizar o Token no banco MySQL local
        $remember = Remember::where('token', $token)->first();

        if (!$remember) {
            abort(404, 'Link de recuperação inválido ou já utilizado.');
        }

        // 2. Dados para o Reset
        $cpf = $remember->cpf;
        // Hash da senha 'Daher@123' conforme fornecido
        $hashPadrao = 'PFK\Z[=d\amZ_^gfueX[^xz|~¿¿¿¿¿';

        // 3. Executar o UPDATE no SoulMV (Oracle)
        // Setamos a senha padrão, forçamos o login, reativamos o usuário e limpamos tentativas
        // dbasgu é o padrão de schema do MV
        // Usamos REGEXP_REPLACE para garantir o match do CPF caso haja máscaras no banco
        $sql = "UPDATE dbasgu.usuarios 
                SET cd_senha = '$hashPadrao', 
                    sn_senha_plogin = 'S', 
                    sn_ativo = 'S', 
                    nr_tentativa_login = 0, 
                    ds_observacao = 'senha redefinida atraves do portal de reset de senha em ' || TO_CHAR(SYSDATE, 'DD/MM/YYYY HH24:MI')
                WHERE REGEXP_REPLACE(cpf, '[^0-9]', '') = '$cpf'";

        $status = $this->mv_execute($sql);

        if (is_string($status) && strpos($status, 'ERRO_ORACLE:') === 0) {
             return "Ocorreu um erro de comunicação com o SoulMV: " . str_replace('ERRO_ORACLE:', '', $status);
        }

        // Verificar se alguma linha foi de fato alterada
        if ($status->rowCount() === 0) {
            return "Aviso: O usuário foi validado, mas o comando de redefinição não encontrou o registro no SoulMV para atualizar. SQL: " . $sql;
        }

        // 4. Limpar o token para não ser reutilizado
        $remember->delete();

        // 5. Exibir sucesso final
        return view('reset-password', ['sucesso' => true]);

    }



    public function mv_query($sql) {



        $tns = "
        (DESCRIPTION =
            (ADDRESS_LIST =
              (ADDRESS = (PROTOCOL = TCP)(HOST = sml-scan.hdls.home)(PORT = 1521))
            )
            (CONNECT_DATA =
              (SERVICE_NAME = HTML5HML)
            )
          )
               ";
        $db_username = "RESET_SENHA_MV";
        $db_password = env('DB_PASSWORD', '');
        try{
            $conn = new PDO("oci:dbname=".$tns.';charset=UTF8',$db_username,$db_password);
            $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            
            $stmt = $conn->query($sql);

            if($stmt){
                return $stmt->fetchAll(PDO::FETCH_ASSOC);
            }
            
            return null;

        } catch(\PDOException $e) {
            // Retornamos a mensagem de erro real para diagnóstico
            return 'ERRO_ORACLE: ' . $e->getMessage();
        }


    }

    public function mv_execute($sql) {

        $tns = "
        (DESCRIPTION =
            (ADDRESS_LIST =
              (ADDRESS = (PROTOCOL = TCP)(HOST = sml-scan.hdls.home)(PORT = 1521))
            )
            (CONNECT_DATA =
              (SERVICE_NAME = HTML5HML)
            )
          )
               ";
        $db_username = "RESET_SENHA_MV";
        $db_password = env('DB_PASSWORD', '');
        try{
            $conn = new PDO("oci:dbname=".$tns.';charset=UTF8',$db_username,$db_password);
            $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

            $conn->beginTransaction();
            $stmt = $conn->prepare($sql);

            $stmt->execute();
            $conn->commit();

            return $stmt;

        } catch(\PDOException $e) {
            if (isset($conn)) {
                $conn->rollback();
            }

            return 'ERRO_ORACLE: ' . $e->getMessage();
        }
    }
}
