<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Test endpoints
Route::get('/test', function () {
    return response()->json([
        'message' => 'Backend API is working!',
        'status' => 'success',
        'timestamp' => now()
    ]);
});

Route::post('/echo', function (Request $request) {
    return response()->json([
        'message' => 'Received your data!',
        'data' => $request->all(),
        'status' => 'success'
    ]);
}); 