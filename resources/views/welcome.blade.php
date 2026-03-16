<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Recuperação de Senha</title>
    <!-- Inclua o link para o CSS do Tailwind -->
    <script src="https://cdn.tailwindcss.com"></script>
    @livewireStyles

    <wireui:scripts />
    <script src="//unpkg.com/alpinejs" defer></script>


</head>

<body class="bg-gray-100 h-screen flex items-center justify-center">
    {{ $slot }}
    @livewireScripts
</body>

</html>
