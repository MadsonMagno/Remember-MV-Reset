<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Definir Nova Senha - Hospital Daher</title>
    <!-- Inclua o link para o CSS do Tailwind -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="//unpkg.com/alpinejs" defer></script>
</head>

<body class="bg-gray-100 h-screen flex items-center justify-center">

<div class="max-w-md w-full p-6 bg-white rounded-lg shadow-md">

    <div class="flex items-center justify-center mb-6">
        <img src="{{ asset('logo.png') }}" alt="Hospital Daher">
    </div>

    <h2 class="text-2xl font-semibold mb-6">Redefinição de Senha</h2>

    @if (isset($sucesso) && $sucesso)
        <div class="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
            <span class="block sm:inline">Senha restaurada com sucesso!</span>
        </div>
        
        <div class="mb-6 text-gray-600">
            <p class="mb-4">Sua conta no SoulMV acaba de ser restaurada para a senha padrão:</p>
            <div class="bg-gray-100 p-3 text-center rounded border border-dashed border-gray-400 font-mono text-xl mb-4">
                Daher@123
            </div>
            <p class="text-sm"><strong>Atenção:</strong> Ao realizar o login no sistema MV com esta senha, você será solicitado a cadastrar uma nova senha definitiva imediatamente.</p>
        </div>

        <a href="http://pac.hospitaldaher.com.br/projetos/remember/public/" class="block bg-red-500 w-full text-center text-white py-2 px-4 rounded hover:bg-red-600 focus:outline-none focus:bg-red-600">Voltar para o Portal</a>
    @else
        <div class="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <span class="block sm:inline">Ocorreu um erro ou o link expirou. Por favor, solicite um novo reset na página inicial.</span>
        </div>
    @endif

</div>

</body>
</html>
