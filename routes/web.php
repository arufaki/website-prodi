<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

use App\Http\Controllers\{
    Auth\AuthenticatedSessionController,
    Auth\RegisteredUserController,
    Auth\SocialiteController,
    Admin\AnnouncementController,
    Admin\BlogController,
    Admin\GalleryController,
    Admin\NewsController,
    Admin\StructuralController,
    Admin\TracerStudyController,
    Admin\UsersController,
    Admin\BannerController,
    Admin\BlogCategoryController,
    Admin\BlogTagController,
    Admin\CurriculumController,
    Admin\CoursesController,
    Admin\CoursePrerequisitesController,
    Admin\CurriculumCourseController,
    Admin\AgendaController,
    Admin\RuangMahasiswaController,
    Admin\OrmawaController,
    Admin\AcademicFileController,
    Admin\JobVacancyController,
    Admin\KritikSaranController,
    Admin\RepositoryPracticeController,
    Admin\ForumThreadController,
    Admin\AdminController,
    Admin\PermissionController,
    Admin\MahasiswaController,
    Admin\VisiMisiController,
    Admin\ProfilLulusanController,
    User\UserDashboardController,
    User\UserTracerController,
    User\UserRepositoryPracticeController,
    User\BlogMahasiswaController,
    User\UserJobVacancy,
    Forum\ForumController,
    Forum\ForumSettingsController,
    Forum\ForumProfileController,
    MainController,
    TracerStudyAnswerController,
    UserController,
    AnswerSubmissionController,
};

// -------------------- PUBLIC ROUTES --------------------
Route::get('/', [MainController::class, 'index'])->name('home');
Route::get('/blog', [MainController::class, 'blog'])->name('blog');
Route::get('/blog/{slug}', [MainController::class, 'detailBlog'])->name('blog.detail');
Route::get('/berita', [MainController::class, 'berita'])->name('berita');
Route::get('/berita/{slug}', [MainController::class, 'detailBerita'])->name('berita.detail');
Route::get('/tracerstudy', [MainController::class, 'tracerstudy'])->name('tracerstudy');
Route::get('/visi-misi', [MainController::class, 'visimisi'])->name('visimisi');
Route::get('/akreditasi', [MainController::class, 'akreditasi'])->name('akreditasi');
Route::get('/pimpinan-staff', [MainController::class, 'pimpinanstaff'])->name('pimpinanstaff');
Route::get('/profil-lulusan', [MainController::class, 'profillulusan'])->name('profillulusan');
Route::get('/kurikulum', [MainController::class, 'kurikulum'])->name('kurikulum');
Route::get('/pengumuman', [MainController::class, 'pengumuman'])->name('pengumuman');
Route::get('/agenda', [MainController::class, 'agenda'])->name('agenda');
Route::get('/sambutan', [MainController::class, 'sambutan'])->name('sambutan');
Route::get('/ruang-mahasiswa', [MainController::class, 'ruangmahasiswa'])->name('ruangmahasiswa');
Route::get('/loker-si', [MainController::class, 'jobvacancy'])->name('jobvacancy');
Route::get('/kritik-saran', [MainController::class, 'kritiksaran'])->name('kritiksaran');

// -------------------- AUTH ROUTES (GUEST) --------------------
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store']);

    Route::get('/register', [RegisteredUserController::class, 'create'])->name('register');
    Route::post('/register', [RegisteredUserController::class, 'store']);
});

// -------------------- AUTH ROUTES (AUTHENTICATED) --------------------
Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');


    // Role update (admin panel)
    Route::put('/user/{id}/roles', [UserController::class, 'updateRoles']);

    // Request account company
    Route::post('/request-account', [UserController::class, 'requestAccount'])->name('request.account');

    // Store comment
    Route::post('/blog/comment', [MainController::class, 'storeComment']);

    // Store reply
    Route::post('/blog/reply', [MainController::class, 'storeReply']);

    // Store blog like
    Route::post('/blog/like', [MainController::class, 'storeBlogLike']);

    // Store comment like
    Route::post('/blog/comment/like', [MainController::class, 'storeCommentLike']);
});

// -------------------- USER ROUTES (AUTH + ROLE:ALUMNI) --------------------

Route::middleware('auth', 'alumniOnly')->group(function () {
    Route::get('/tracerstudy/form', [MainController::class, 'tracerform'])->name('tracerform');

    Route::post('/tracerstudy/form/submit', [AnswerSubmissionController::class, 'store'])
        ->name('tracerstudy.submit');
});

// -------------------- DASHBOARD ROUTES (AUTH) --------------------

Route::middleware(['web', 'auth'])
    ->prefix('user')
    ->name('user.')
    ->group(function () {
        Route::get('dashboard', [UserDashboardController::class, 'index'])->name('dashboard');

        Route::resources([
            'tracerstudy' => UserTracerController::class,
            'repository-practice' => UserRepositoryPracticeController::class,
            'blog' => BlogMahasiswaController::class,
        ]);
    });

// -------------------- JOB VACANCY ROUTES (AUTH + ROLE:ALUMNI) --------------------
Route::middleware(['web', 'auth', 'alumniOnlyJobVacancy'])
    ->prefix('user')
    ->name('user.')
    ->group(function () {
        Route::resource('job-vacancy', UserJobVacancy::class);
    });


// -------------------- ADMIN ROUTES (AUTH + ROLE:ADMIN) --------------------

Route::middleware(['auth', 'adminOnly'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('dashboard', [AdminController::class, 'dashboard'])->name('dashboard');

        Route::post('/permission/{role}/update', [PermissionController::class, 'updatePermissions'])
    ->name('permission.update-permissions');

        // Route untuk export mahasiswa
        Route::get('/mahasiswa/export', [MahasiswaController::class, 'export'])->name('mahasiswa.export');

        // Route untuk import mahasiswa
        Route::post('/mahasiswa/import', [MahasiswaController::class, 'import'])->name('mahasiswa.import');

        
        Route::resources([
            'struktural' => StructuralController::class,
            'visi-misi' => VisiMisiController::class,
            'profil-lulusan' => ProfilLulusanController::class,
            'blog'       => BlogController::class,
            'galeri'     => GalleryController::class,
            'pengumuman' => AnnouncementController::class,
            'tracerstudy' => TracerStudyController::class,
            'users'      => UsersController::class,
            'blog'       => BlogController::class,
            'blog-category' => BlogCategoryController::class,
            'blog-tag'  => BlogTagController::class,
            'banner'     => BannerController::class,
            'berita'    =>  NewsController::class, 
            'kurikulum'  => CurriculumController::class,
            'courses'     => CoursesController::class,
            'curriculumcourses' => CurriculumCourseController::class,
            'agenda' => AgendaController::class,
            'ruang-mahasiswa' => RuangMahasiswaController::class,
            'ormawa' => OrmawaController::class,
            'academic-file' => AcademicFileController::class,
            'repository-practice' => RepositoryPracticeController::class,
            'job-vacancy' => JobVacancyController::class,
            'kritik-saran' => KritikSaranController::class,
            'forum-thread' => ForumThreadController::class,
            'permission' => PermissionController::class,
            'mahasiswa' => MahasiswaController::class,
            // Batasi resource agar tidak bentrok dengan rute custom GET
            'course-prerequisites' => CoursePrerequisitesController::class,
        ]);

        // Route khusus untuk ambil prasyarat per matakuliah (hindari bentrok dengan resource show)
        Route::get('/courses/{courseId}/prerequisites', [CoursePrerequisitesController::class, 'getCoursePrerequisites'])
            ->name('courses.prerequisites');

});

// approve tracer answer
Route::post('/admin/tracerstudy/approve', [TracerStudyController::class, 'approvePackage'])
    ->name('tracerstudy.approve');

// decline tracer answer
Route::post('/admin/tracerstudy/decline', [TracerStudyController::class, 'declinePackage'])
    ->name('tracerstudy.decline');

// decline repository practice
Route::post('/admin/repository-practice/decline/{id}', [RepositoryPracticeController::class, 'decline'])
    ->name('repository-practice.decline');

// accept repository practice
Route::post('/admin/repository-practice/accept/{id}', [RepositoryPracticeController::class, 'accept'])
    ->name('repository-practice.accept');

    

// -------------------- OAUTH --------------------
Route::get('/auth/{provider}', [SocialiteController::class, 'redirect']);
Route::get('/auth/{provider}/callback', [SocialiteController::class, 'callback']);

// -------------------- Kritik & Saran --------------------
Route::post('/kritik-saran', [MainController::class, 'storeKritikSaran'])
    ->name('kritik-saran.store');


// -------------------- Forum ROUTES --------------------
Route::get('/forum', [ForumController::class, 'index'])->name('forum.index');
Route::get('/forum/detail/{slug}', [ForumController::class, 'show'])->name('forum.show');
Route::get('/forum/kategori/{category}', [ForumController::class, 'category'])->name('forum.category');
Route::get('/forum/search/{search}', [ForumController::class, 'search'])->name('forum.search');

// Forum routes yang membutuhkan autentikasi
Route::middleware('auth')->group(function () {
    Route::post('/forum/create', [ForumController::class, 'createThread'])->name('forum.create');
    Route::post('/forum/comment', [ForumController::class, 'createComment'])->name('forum.comment');
    Route::post('/forum/thread/{thread}/like', [ForumController::class, 'likeThread'])->name('forum.thread.like');
    Route::post('/forum/thread/{thread}/unlike', [ForumController::class, 'unlikeThread'])->name('forum.thread.unlike') ;
    Route::delete('/forum/thread/{id}', [ForumController::class, 'deleteThread'])->name('forum.thread.delete');
});


Route::middleware('auth')
    ->prefix('forum')
    ->name('forum.')
    ->group(function () {
        Route::resources([
            'settings' => ForumSettingsController::class,
            'profile' => ForumProfileController::class,
        ]);
        // Route untuk ganti password
        Route::post('settings/{id}/change-password', [ForumSettingsController::class, 'changePassword'])->name('settings.change-password');
        
        // Route untuk follow/unfollow
        Route::post('profile/{user}/follow', [ForumProfileController::class, 'follow'])->name('profile.follow');
        Route::post('profile/{user}/unfollow', [ForumProfileController::class, 'unfollow'])->name('profile.unfollow');
    });





 
