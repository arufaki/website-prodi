<?php

namespace Database\Seeders;

use App\Models\Blog;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class BlogSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Hapus semua file di folder blog di storage
        $storagePath = storage_path('app/public/blog');
        if (File::exists($storagePath)) {
            File::deleteDirectory($storagePath);
        }
        
        // Buat ulang folder blog
        File::makeDirectory($storagePath, 0755, true);




        $blogsData = [
            [
                'title' => 'What is boilerplate and why do we use it? Necessity of coding style guide',
                'content' => '<h3>By Meet Zaveri</h3><p>&nbsp;</p><p>In Information Technology, a boilerplate is a unit of writing that can be reused over and over without change. By extension, the idea is sometimes applied to reusable programming, as in "boilerplate code."</p><p>&nbsp;</p><p>Legal agreements, including software and hardware terms and conditions, make abundant use of boilerplates.</p><p>&nbsp;</p><p>For instance, a lawyer may give you a five page contract to sign, but most of the contract is boilerplate — meaning it\'s the same for everyone who gets that contract, with only a few lines changed here and there.</p><p>&nbsp;</p><p>In computer programming, <strong>boilerplate code</strong> or <strong>boilerplate</strong> refers to sections of code that have to be included in many places with little or no alteration. It is often used when referring to languages that are considered <i>verbose</i>, i.e. the programmer must write a lot of code to do minimal jobs.</p>',
                'category_id' => 1,
                'user_id' => 1,
                'thumbnail' => 'boilerplate.png',
                'status' => 'published',
                'published_at' => null,
                'views' => 0,
            ],
            [
                'title' => 'How to Write Math Equations in Google Docs',
                'content' => '<h3>Math equations are a critical part of academic papers, research reports, and technical documentation. While LaTeX is widely used for professional typesetting, Google Docs offers a robust set of features for inserting and formatting math equations and also supports LaTeX-style input.</h3><p>&nbsp;</p><p>Whether you\'re a student submitting a math assignment or a professional documenting formulas, Google Docs provides multiple ways to insert and format equations efficiently.</p><p>&nbsp;</p><p>In this article, you\'ll learn how to <a href="https://support.google.com/docs/answer/160749">write math equations in Google Docs</a> using different methods, including using Google Docs\' built-in equation editor and typing LaTeX-style commands directly, inserting complex equations with the help of the Auto-LaTeX add-on, and copying math equations from <a href="https://chromewebstore.google.com/detail/chatgpt-to-google-docs-or/oibghjgooccojibfacdonaoipegckdeg">ChatGPT to Google Docs</a> without losing formatting by using the ChatGPT to Google Docs or PDF Chrome extension.</p>',
                'category_id' => 2,
                'user_id' => 1,
                'thumbnail' => 'googlesheet.webp',
                'status' => 'published',
                'published_at' => null,
                'views' => 0,
            ],
            [
                'title' => 'React 19: The New Features You Need to Know',
                'content' => '<h2><strong>What’s new in React 19</strong></h2><h3><strong>Actions</strong></h3><p>A common use case in React apps is to perform a data mutation and then update state in response. For example, when a user submits a form to change their name, you will make an API request, and then handle the response. In the past, you would need to handle pending states, errors, optimistic updates, and sequential requests manually.</p><p>&nbsp;</p><p>In React 19, we’re adding support for using async functions in transitions to handle pending states, errors, forms, and optimistic updates automatically.</p><p>&nbsp;</p><p>The async transition will immediately set the isPending state to true, make the async request(s), and switch isPending to false after any transitions. This allows you to keep the current UI responsive and interactive while the data is changing.</p><p>&nbsp;</p><p>Building on top of Actions, React 19 introduces <a href="https://react.dev/blog/2024/12/05/react-19#new-hook-optimistic-updates">useOptimistic</a> to manage optimistic updates, and a new hook <a href="https://react.dev/blog/2024/12/05/react-19#new-hook-useactionstate">React.useActionState</a> to handle common cases for Actions. In react-dom we’re adding <a href="https://react.dev/blog/2024/12/05/react-19#form-actions">&lt;form&gt; Actions</a> to manage forms automatically and <a href="https://react.dev/blog/2024/12/05/react-19#new-hook-useformstatus">useFormStatus</a> to support the common cases for Actions in forms.</p><p>&nbsp;</p><h3><strong>New hook: useActionState</strong></h3><p>useActionState accepts a function (the “Action”), and returns a wrapped Action to call. This works because Actions compose. When the wrapped Action is called, useActionState will return the last result of the Action as data, and the pending state of the Action as pending.</p><p>&nbsp;</p><h3><strong>React DOM: &lt;form&gt; Actions</strong></h3><p>Actions are also integrated with React 19’s new &lt;form&gt; features for react-dom. We’ve added support for passing functions as the action and formAction props of &lt;form&gt;, &lt;input&gt;, and &lt;button&gt; elements to automatically submit forms with Actions.</p><p>&nbsp;</p><p>When a &lt;form&gt; Action succeeds, React will automatically reset the form for uncontrolled components. If you need to reset the &lt;form&gt; manually, you can call the new requestFormReset React DOM API.</p><p>For more information, see the react-dom docs for <a href="https://react.dev/reference/react-dom/components/form">&lt;form&gt;</a>, <a href="https://react.dev/reference/react-dom/components/input">&lt;input&gt;</a>, and &lt;button&gt;.</p><p>&nbsp;</p><h3><strong>New hook: useOptimistic</strong></h3><p>&nbsp;</p><p>Another common UI pattern when performing a data mutation is to show the final state optimistically while the async request is underway. In React 19, we’re adding a new hook called useOptimistic to make this easier.</p><p>&nbsp;</p><p>The useOptimistic hook will immediately render the optimisticName while the updateName request is in progress. When the update finishes or errors, React will automatically switch back to the currentName value.</p><p>&nbsp;</p><h3><strong>New API: use</strong></h3><p>In React 19 we’re introducing a new API to read resources in render: use.</p><p>&nbsp;</p><p>The use API can only be called in render, similar to hooks. Unlike hooks, use can be called conditionally. In the future we plan to support more ways to consume resources in render with use.</p>',
                'category_id' => 1,
                'user_id' => 1,
                'thumbnail' => 'react19.jpeg',
                'status' => 'published',
                'published_at' => null,
                'views' => 0,
            ],
        ];

        foreach ($blogsData as &$blog) {
            // Generate slug
            $blog['slug'] = Str::slug($blog['title'], '-');

            // Handle thumbnail
            $extension = pathinfo($blog['thumbnail'], PATHINFO_EXTENSION);
            $newFileName = Str::random(40) . '.' . $extension;
            $sourcePath = public_path('assets/images/blogs/' . $blog['thumbnail']);
            $destinationDir = storage_path('app/public/blog/');
            $destinationPath = $destinationDir . $newFileName;

            // Pastikan direktori tujuan ada
            if (!File::exists($destinationDir)) {
                File::makeDirectory($destinationDir, 0755, true);
            }

            // Copy file
            if (file_exists($sourcePath)) {
                File::copy($sourcePath, $destinationPath);
                $blog['thumbnail'] = 'blog/' . $newFileName;
            } else {
                // Jika file tidak ada, isi thumbnail dengan null
                $blog['thumbnail'] = null;
            }

            // Set timestamps
            $blog['created_at'] = now();
            $blog['updated_at'] = now();
        }
        unset($blog);

        DB::table('blogs')->insert($blogsData);
    }
}
