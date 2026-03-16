<div class="max-w-md w-full p-6 bg-white rounded-lg shadow-md">

    <div class="flex items-center justify-center mb-6">
    <img src="{{asset('logo.png')}}" alt="Hospital Daher">
    </div>

    <h2 class="text-2xl font-semibold mb-6">Recuperação de Senha</h2>

    @if (session()->has('success'))
        <div class="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
            <span class="block sm:inline">{{ session('success') }}</span>
        </div>
    @endif

    @if (session()->has('error'))
        <div class="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <span class="block sm:inline">{{ session('error') }}</span>
        </div>
    @endif

    <form wire:submit.prevent="enviarEmail">
        <div class="mb-4">
            <label for="cpf" class="block text-gray-700">CPF</label>
            <input type="text" wire:model.defer="cpf" class="block w-full rounded-md border-0 bg-white/5 py-1.5 text-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6">
            @error('cpf') <span class="text-red-500 text-sm">{{ $message }}</span> @enderror
        </div>

        <div class="mb-4">
            <label for="email" class="block text-gray-700">Email</label>
            <input type="email" wire:model.defer="email" class="block w-full rounded-md border-0 bg-white/5 py-1.5 text-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6">
            @error('email') <span class="text-red-500 text-sm">{{ $message }}</span> @enderror
        </div>

        <button type="submit" class="bg-red-500 w-full text-white py-2 px-4 rounded hover:bg-red-600 focus:outline-none focus:bg-red-600 disabled:opacity-50" wire:loading.attr="disabled">
            <span wire:loading.remove>Enviar</span>
            <span wire:loading>Processando...</span>
        </button>

    </form>
</div>
