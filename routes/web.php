<?php

use App\Http\Controllers\ResetController;
use App\Http\Livewire\Remember;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', Remember::class);
// Route::get('/{profat}',  [ResetController::class, 'reset']);

// REATIVAR ROTA DE RESET
Route::get('/reset/{token}', [ResetController::class, 'reset'])->name('reset');
