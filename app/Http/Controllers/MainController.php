<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Models\News;
use App\Models\QuestionPackage;
use App\Models\BlogComment;
use App\Models\BlogLike;
use App\Models\Announcement;
use App\Models\Banner;
use App\Models\CurriculumCourse;
use Illuminate\Http\Request;
use App\Models\Structural;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use App\Models\BlogCategory;
use App\Models\BlogTag;
use App\Models\Agenda;
use App\Models\CommentLike;
use App\Models\Ormawa;
use App\Models\AcademicFile;
use App\Models\RepositoryPractice;
use App\Models\JobVacancy;
use App\Models\KritikSaran;
use App\Models\VisiMisi;
use App\Models\GraduateProfile;

use Illuminate\Support\Facades\Log;

class MainController extends Controller
{
    public function index()
    {
        $blogs = Blog::orderBy('created_at', 'desc')->limit(5)->get();
        $news = News::orderBy('created_at', 'desc')->limit(5)->get();
        $banners = Banner::orderBy('created_at', 'desc')->limit(5)->get();
        $announcements = Announcement::orderBy('created_at', 'desc')->limit(5)->get();
        return inertia('Home', [
            'blogs' => $blogs,
            'news' => $news,
            'banners' => $banners,
            'announcements' => $announcements,
        ]);
        // return Inertia::render('Home');
    }


    public function sambutan()
    {
        return inertia("Sambutan");
    }

    public function berita()
    {
        $news = News::where('status', 'published')
            ->orderBy('created_at', 'desc')
            ->paginate(6);
        $topNews = News::where('status', 'published')
            ->orderBy('created_at', 'desc')
            ->take(7)
            ->get();

        return inertia('Berita', [
            'news' => $news,
            'topNews' => $topNews,
        ]);
    }

    public function detailBerita($slug)
    {
        $news = News::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();
        $relatedNews = News::where('id', '!=', $news->id)
            ->where('status', 'published')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();
        return inertia('DetailBerita', compact('news', 'relatedNews'));
    }

    public function blog()
    {
        $blogs = Blog::with(['category', 'tags', 'user'])
            ->where('status', 'published')
            ->orderBy('created_at', 'desc')
            ->get();
        $categories = BlogCategory::all();
        $tags = BlogTag::all();
        
        return inertia('Blog', compact('blogs', 'categories', 'tags'));
    }

    public function detailBlog($slug)
    {
        $blog = Blog::with(['category', 'tags', 'user'])
            ->where('slug', $slug)
            ->firstOrFail();

        $categories = BlogCategory::all();

        $relatedBlogs = Blog::with(['category', 'tags'])
            ->where('id', '!=', $blog->id)
            ->where('status', 'published')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        $comments = BlogComment::with(['user', 'likes'])
            ->where('blog_id', $blog->id)
            ->where('parent_id', null)
            ->orderBy('created_at', 'desc')
            ->get();

        $replies = BlogComment::with(['user', 'likes'])
            ->where('blog_id', $blog->id)
            ->whereIn('parent_id', $comments->pluck('id'))
            ->orderBy('created_at', 'desc')
            ->get();

        $blogLikes = BlogLike::where('blog_id', $blog->id)->get();

        return inertia('DetailBlog', [
            'blog' => $blog,
            'categories' => $categories,
            'relatedBlogs' => $relatedBlogs,
            'comments' => $comments,
            'replies' => $replies,
            'blogLikes' => $blogLikes,
            'auth' => [
                'user' => Auth::user() ? [
                    'id' => Auth::user()->id,
                    'name' => Auth::user()->name,
                    'email' => Auth::user()->email,
                ] : null
            ]
        ]);
    }

    public function storeComment(Request $request)
    {
        $request->validate([
            'blog_id' => 'required|exists:blogs,id',
            'user_id' => 'required|exists:users,id',
            'content' => 'required|string|max:255',
            'parent_id' => 'nullable|exists:blog_comments,id',
        ]);

        BlogComment::create([
            'blog_id' => $request->blog_id,
            'user_id' => $request->user_id,
            'content' => $request->content,
            'parent_id' => $request->parent_id,
        ]);
        
        return redirect()->back()->with('success', 'Komentar berhasil disimpan.');
    }

    public function storeReply(Request $request)
    {
        $request->validate([
            'blog_id' => 'required|exists:blogs,id',
            'user_id' => 'required|exists:users,id',
            'content' => 'required|string|max:255',
            'parent_id' => 'required|exists:blog_comments,id',
        ]);

        BlogComment::create([
            'blog_id' => $request->blog_id,
            'user_id' => $request->user_id,
            'content' => $request->content,
            'parent_id' => $request->parent_id,
        ]);
        return redirect()->back()->with('success', 'Balasan berhasil disimpan.');
    }

    public function tracerstudy()
    {
        return inertia("TracerStudy/TracerStudy");
    }

    public function tracerform()
    {
        $packages = QuestionPackage::with([
            'questions.options',
            'questions.answers',
        ])->where('is_active', true)->get();

        // $questions = Question::with('options')->where('is_active', true)->get();
        return inertia("TracerStudy/TracerForm", [
            'packages' => $packages,
            'roles' => Auth::user()->getRoleNames(),
        ]);
    }

    public function visimisi()
    {
        $visiMisi = [
            [
                'visi' => VisiMisi::where('type', 'visi')->orderBy('order')->get()->map(function($item) {
                    return [
                        'id' => $item->id,
                        'content' => $item->content,
                        'order' => $item->order
                    ];
                })->toArray(),
                'misi' => VisiMisi::where('type', 'misi')->orderBy('order')->get()->map(function($item) {
                    return [
                        'id' => $item->id,
                        'content' => $item->content,
                        'order' => $item->order
                    ];
                })->toArray(),
                'sasaran' => VisiMisi::where('type', 'sasaran')->orderBy('order')->get()->map(function($item) {
                    return [
                        'id' => $item->id,
                        'content' => $item->content,
                        'order' => $item->order
                    ];
                })->toArray(),
                'tujuan' => VisiMisi::where('type', 'tujuan')->orderBy('order')->get()->map(function($item) {
                    return [
                        'id' => $item->id,
                        'content' => $item->content,
                        'order' => $item->order
                    ];
                })->toArray()
            ]
        ];

        return Inertia::render("VisiMisi", [
            'visiMisi' => $visiMisi,
        ]);
    }

    public function akreditasi()
    {
        return inertia("Akreditasi");
    }

    public function pimpinanstaff()
    {
        $structurals = Structural::paginate(10);
        return inertia("PimpinanStaff", compact('structurals'));
    }

    public function profillulusan()
    {
        $profiles = [
            'profil' => GraduateProfile::where('type', 'profil')->orderBy('order')->get(['id','content','order']),
            'kompetensi_prodi' => GraduateProfile::where('type', 'kompetensi_prodi')->orderBy('order')->get(['id','content','order']),
            'kompetensi_universitas' => GraduateProfile::where('type', 'kompetensi_universitas')->orderBy('order')->get(['id','content','order']),
        ];
        return inertia("ProfilLulusan", compact('profiles'));
    }

    public function kurikulum()
    {
        $curriculumCourses = CurriculumCourse::with(['curriculum', 'course', 'semester', 'course.prerequisites'])
            ->get()
            ->groupBy('curriculum_id')
            ->map(function ($courses) {
                // Ambil data kurikulum dari relasi
                $curriculum = $courses->first()->curriculum;
                
                return [
                    'id' => $curriculum->id,
                    'nama' => $curriculum->nama,
                    'tahun' => $curriculum->tahun,
                    'is_active' => $curriculum->is_active,
                    'semesters' => $courses->groupBy('semester_id')
                        ->map(function ($semesterCourses) {
                            $semester = $semesterCourses->first()->semester;
                            return [
                                'id' => $semester->id,
                                'nama' => $semester->nama,
                                'courses' => $semesterCourses->map(function ($course) {
                                    return [
                                        'id' => $course->id,
                                        'course' => $course->course,
                                        'is_required' => $course->is_required,
                                        'prerequisites' => $course->course->prerequisites->map(function ($prerequisite) {
                                            return [
                                                'id' => $prerequisite->id,
                                                'course_id' => $prerequisite->course_id,
                                                'prerequisite_course_id' => $prerequisite->prerequisite_course_id,
                                                'prerequisite_course' => [
                                                    'id' => $prerequisite->prerequisiteCourse->id,
                                                    'kode' => $prerequisite->prerequisiteCourse->kode,
                                                    'nama' => $prerequisite->prerequisiteCourse->nama,
                                                    'sks' => $prerequisite->prerequisiteCourse->sks,
                                                ]
                                            ];
                                        })
                                    ];
                                })
                            ];
                        })
                ];
            });

        return inertia("Kurikulum", compact('curriculumCourses'));
    }

    public function pengumuman()
    {
        $announcements = Announcement::orderBy('created_at', 'desc')->get();
        return inertia("Pengumuman", compact('announcements'));
    }

    public function agenda()
    {
        $agendas = Agenda::orderBy('created_at', 'desc')->get();
        return inertia("Agenda", compact('agendas'));
    }

    public function storeBlogLike(Request $request)
    {
        $request->validate([
            'blog_id' => 'required|exists:blogs,id',
            'user_id' => 'required|exists:users,id',
        ]);

        $existingLike = BlogLike::where('blog_id', $request->blog_id)
            ->where('user_id', $request->user_id)
            ->first();

        if ($existingLike) {
            $existingLike->delete();
        } else {
            BlogLike::create([
                'blog_id' => $request->blog_id,
                'user_id' => $request->user_id,
            ]);
        }

        $blogLikes = BlogLike::where('blog_id', $request->blog_id)->get();

        return back()->with([
            'blogLikes' => $blogLikes
        ]);
    }

    public function storeCommentLike(Request $request)
    {
        $request->validate([
            'comment_id' => 'required|exists:blog_comments,id',
            'user_id' => 'required|exists:users,id',
        ]);

        $existingLike = CommentLike::where('comment_id', $request->comment_id)
            ->where('user_id', $request->user_id)
            ->first();

        if ($existingLike) {
            $existingLike->delete();
        } else {
            CommentLike::create([
                'comment_id' => $request->comment_id,
                'user_id' => $request->user_id,
            ]);
        }

        $commentLikes = CommentLike::where('comment_id', $request->comment_id)->get();

        return back()->with([
            'commentLikes' => $commentLikes
        ]);
    }

    public function ruangmahasiswa() {
        $ormawas = Ormawa::all();
        $academicFiles = AcademicFile::orderBy('created_at', 'desc')->get();
        $repositoryPractices = RepositoryPractice::with('user')->where('status', 'accepted')->orderBy('created_at', 'desc')->get();
        return inertia('RuangMahasiswa', compact('ormawas', 'academicFiles', 'repositoryPractices'));
    }

    public function jobvacancy()
    {
        $jobVacancies = JobVacancy::orderBy('created_at', 'desc')->get();
        return inertia('JobVacancy', compact('jobVacancies'));
    }

    public function kritiksaran()
    {
        return inertia('KritikSaran');
    }

    public function storeKritikSaran(Request $request) {
        Log::info("data yang dikirim: ", $request->all());

        try {
            $kritikSaran = KritikSaran::create($request->all());
            return redirect()->back()->with('success', 'Kritik dan saran berhasil dikirim.');
        } catch (\Exception $e) {
            Log::error("Error: " . $e->getMessage());
            return redirect()->back()->with('error', 'Gagal mengirim kritik dan saran.');
        }
    }
}
