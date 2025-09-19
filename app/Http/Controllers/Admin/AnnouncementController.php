<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AnnouncementController extends Controller
{
    public function __construct()
    {
        $this->middleware('permission:view pengumuman')->only(['index']);
        $this->middleware('permission:add pengumuman')->only(['create', 'store']);
        $this->middleware('permission:edit pengumuman')->only(['edit', 'update']);
        $this->middleware('permission:delete pengumuman')->only(['destroy']);
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $announcements = Announcement::latest()->paginate(5);
        return inertia('Admin/Pengumuman', [
            'announcements' => $announcements,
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
        // dd($request);
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required',
            'priority' => 'required',
            'start_date' => 'required',
            'finish_date' => 'required',
        ]);

        $announcement = new Announcement();
        $announcement->title = $request->input('title');
        $announcement->slug = Str::slug($request->input('title'), '-');
        $announcement->content = $request->input('content');
        $announcement->priority = $request->input('priority');
        $announcement->start_date = $request->input('start_date');
        $announcement->finish_date = $request->input('finish_date');

        $announcement->save();

        return redirect()->back();
    }

    /**
     * Display the specified resource.
     */
    public function show(Announcement $announcement)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Announcement $announcement)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        // dd($request);
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required',
            'priority' => 'required',
            'start_date' => 'required',
            'finish_date' => 'required',
        ]);

        $announcement = Announcement::findOrFail($id);

        $announcement->title = $request->input('title');
        $announcement->slug = Str::slug($request->input('title'), '-');
        $announcement->content = $request->input('content');
        $announcement->priority = $request->input('priority');
        $announcement->start_date = $request->input('start_date');
        $announcement->finish_date = $request->input('finish_date');

        $announcement->save();

        return redirect()->back();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $announcement = Announcement::findOrFail($id);

        $announcement->delete();

        return back();
    }
}
