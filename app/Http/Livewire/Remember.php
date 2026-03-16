<?php

namespace App\Http\Livewire;

use App\Mail\RememberEmail;
use App\Models\Remember as ModelsRemember;
use Livewire\Component;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;

class Remember extends Component
{

    //public $cpf = '73288020149';
    //public $email = 'consultor03.sistemas@hospitaldaher.com.br';

    public $cpf;
    public $email;

    public function render()
    {
        return view('livewire.remember');
    }


    public function enviarEmail(Request $request){

        $this->validate([
            'cpf' => 'required',
            'email' => 'required|email'
        ], [
            'cpf.required' => 'O campo CPF é obrigatório.',
            'email.required' => 'O campo E-mail é obrigatório.',
            'email.email' => 'O formato de E-mail é inválido.'
        ]);

        // Sanetizar CPF removendo qualquer caractere que não seja número
        $this->cpf = preg_replace('/[^0-9]/', '', $this->cpf);

        // Instanciar controller para usar a conexão ORACLE
        $mv = new \App\Http\Controllers\ResetController();
        
        // 1. Verificar se o usuário existe pelo CPF (Removido sn_ativo = 'S' para permitir reset de usuários bloqueados)
        // Usamos REGEXP_REPLACE para garantir que comparamos apenas os números, caso o banco tenha máscaras
        $userRow = $mv->mv_query("SELECT ds_email, nm_usuario FROM dbasgu.usuarios WHERE REGEXP_REPLACE(cpf, '[^0-9]', '') = '{$this->cpf}'");

        // Se houver erro de conexão/query (retorno 'ERRO_ORACLE: ...' do mv_query)
        if (is_string($userRow) && strpos($userRow, 'ERRO_ORACLE:') === 0) {
            session()->flash('error', 'Ocorreu um erro de comunicação com o SoulMV: ' . str_replace('ERRO_ORACLE:', '', $userRow));
            return;
        }

        // Se trouxer nulo ou array vazio, CPF não existe
        if (!$userRow || count($userRow) == 0) {
            session()->flash('error', 'Dados não conferem com os registros do SoulMV. Verifique seu CPF.');
            return;
        }

        // 2. Tentar capturar o e-mail (trata chaves maiúsculas ou minúsculas do PDO)
        $dbEmail = $userRow[0]['DS_EMAIL'] ?? $userRow[0]['ds_email'] ?? null;

        // 3. Se o e-mail estiver vazio ou nulo no banco
        if (empty($dbEmail)) {
            session()->flash('error', 'Seu usuário não possui um e-mail cadastrado no SoulMV. Por favor, abra um chamado no setor de TI para vincular um e-mail à sua conta e permitir o reset automático.');
            return;
        }

        // 4. Validar se o e-mail digitado confere com o do banco
        if (trim(strtolower($dbEmail)) !== trim(strtolower($this->email))) {
            session()->flash('error', 'O e-mail informado não confere com o cadastrado no SoulMV.');
            return;
        }

        $remember = ModelsRemember::create([
            'cpf' => $this->cpf,
            'email' => $this->email,
            'ip' => $_SERVER['REMOTE_ADDR'],
            'token' => Hash::make(now())
        ]);


        try {
            Mail::to($this->email)->send(new RememberEmail($remember));
            session()->flash('success', 'Verificamos seus dados. Um link de reset foi enviado para seu e-mail cadastrado.');
        } catch (\Exception $e) {
            session()->flash('error', 'Ocorreu um erro ao tentar enviar o e-mail. Contate o suporte.');
        }

        $this->reset(['cpf', 'email']);

    }

}
