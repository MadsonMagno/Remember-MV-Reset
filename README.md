# 🗝️ Remember - Recuperação de Senha Self-Service para Sistemas MV

[![Laravel](https://img.shields.io/badge/Laravel-Framework-red.svg)](https://laravel.com/)
[![Livewire](https://img.shields.io/badge/Livewire-Reativo-f06292.svg)](https://livewire.laravel.com/)
[![Oracle](https://img.shields.io/badge/Banco-Oracle%20|%20PostgreSQL-orange.svg)]()
[![Dom%C3%ADnio](https://img.shields.io/badge/Dom%C3%ADnio-SysAdmin%20|%20Sa%C3%BAde-blue.svg)]()

Um portal automatizado de recuperação de senha (self-service) projetado para reduzir o volume de chamados de TI, permitindo que profissionais de saúde redefinam suas próprias senhas do sistema **MV ERP** de forma segura e eficiente.

## 🎯 Problema Resolvido

Em grandes ambientes hospitalares, pedidos de reset de senha são extremamente comuns e podem atrasar o atendimento clínico. O **Remember** resolve isso provendo uma ponte segura e automatizada entre o usuário e as permissões do banco de dados (Oracle/MV).

---

## ⚡ Destaques Técnicos

- **Integração Direta com Banco de Dados:** Interage de forma segura com bancos Oracle e PostgreSQL para atualizar credenciais em tempo real.
- **Fluxo de Segurança Baseado em Token:** Implementa um mecanismo robusto de redefinição com tokens criptografados e expiração por tempo.
- **Interface Reativa:** Construído com Laravel Livewire para uma experiência de usuário rápida e intuitiva.
- **Compatibilidade LDAP:** Projetado para integrar com Active Directory/LDAP para gestão centralizada de identidade.

---

## 📐 Integração Especializada

- **Ponte para MV ERP:** Lógica customizada para lidar com a estrutura específica de usuários e schemas do sistema MV Hospitalar.
- **Segurança em Primeiro Lugar:** Configuração via variáveis de ambiente (sem senhas fixas no código) garantindo deploys seguros.
- **Log de Auditoria:** Rastreia tentativas de reset e atualizações bem-sucedidas para monitoramento de segurança.

---

## 🛠️ Tecnologias

- **Framework:** Laravel 9.x+
- **Frontend:** Livewire, Blade, Tailwind CSS.
- **Infraestrutura:** PHP 8.0+, Tomcat (Opcional), Database PDO (OCI/PgSQL).

---

## 🚦 Como Iniciar

1. **Clonar e Configurar:**
   ```bash
   git clone https://github.com/MadsonMagno/Remember-MV-Reset.git
   cp .env.example .env
   ```
2. **Ambiente:**
   Atualize o `.env` com suas credenciais de `DB_PASSWORD` e detalhes do Oracle TNS.
3. **Instalar Dependências:**
   ```bash
   composer install
   npm install && npm run build
   ```
4. **Servidor:**
   ```bash
   php artisan serve
   ```

---

## 📝 Licença

Desenvolvido para demonstrar habilidades de automação e integração de backend em ambientes críticos de saúde.
