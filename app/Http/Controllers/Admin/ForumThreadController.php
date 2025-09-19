<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Thread;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class ForumThreadController extends Controller
{

    public function __construct()
    {
        $this->middleware('permission:view thread')->only(['index', 'show']);
        $this->middleware('permission:acc or reject thread')->only(['edit', 'update']);
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return inertia('Admin/ForumThread', [
            'threads' => Thread::with('user')->where('status', 'pending')->get(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {

        Log::info($request->all());

        try {
            $thread = Thread::findOrFail($id);
            
            $request->validate([
                'status' => 'required|in:approved,rejected'
            ]);

            $thread->update([
                'status' => $request->status
            ]);

              return back()->with('success', 'Status thread berhasil diperbarui');
        } catch (\Exception $e) {
              Log::error('Error saat mengubah thread:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return back()->with('error', 'Status thread gagal diperbarui');
        }

       
      
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
