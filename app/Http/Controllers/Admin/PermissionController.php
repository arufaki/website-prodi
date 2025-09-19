<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Illuminate\Support\Facades\Log;

class PermissionController extends Controller
{
    public function __construct()
    {
        // Hanya superadmin dan kaprodi yang bisa akses halaman permission
        $this->middleware(function ($request, $next) {
            $user = auth()->user();
            
            if (!$user) {
                abort(403, 'Unauthorized');
            }
            
            $allowedRoles = ['superadmin', 'kaprodi'];
            $userRoles = $user->roles->pluck('name')->toArray();
            
            $hasAccess = false;
            foreach ($allowedRoles as $role) {
                if (in_array($role, $userRoles)) {
                    $hasAccess = true;
                    break;
                }
            }
            
            if (!$hasAccess) {
                abort(403, 'Akses ditolak. Hanya Superadmin dan Kaprodi yang dapat mengakses halaman ini.');
            }
            
            return $next($request);
        });
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $roles = Role::with('permissions')->get(['id', 'name']);
        
        $roles = $roles->map(function ($role) {
            return [
                'id' => $role->id,
                'name' => $role->name,
                'permissions' => $role->permissions->pluck('name')->toArray(),
            ];
        });

        // Get all permissions grouped by category if needed
        $permissions = Permission::all(['id', 'name']);
        
        return inertia('Admin/Permission', [
            'roles' => $roles,
            'permissions' => $permissions,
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
     * Update permissions for a specific role.
     */
    public function updatePermissions(Request $request, string $roleId)
    {
        try {
            // Debug: Log the incoming request
            Log::info('Permission Update Request:', [
                'role_id' => $roleId,
                'request_data' => $request->all(),
                'permissions' => $request->get('permissions', [])
            ]);

            $role = Role::findOrFail($roleId);

            // Validation dengan rule yang lebih fleksibel
            $validated = $request->validate([
                'permissions' => 'array',
                'permissions.*' => 'string',
            ]);

            // Get permissions yang valid saja
            $requestedPermissions = $validated['permissions'] ?? [];
            $validPermissions = [];

            // Check setiap permission apakah exists
            foreach ($requestedPermissions as $permissionName) {
                if (Permission::where('name', $permissionName)->exists()) {
                    $validPermissions[] = $permissionName;
                } else {
                    Log::warning("Permission not found: {$permissionName}");
                }
            }

            Log::info('Valid permissions:', $validPermissions);

            // Sync permissions
            $role->syncPermissions($validPermissions);

            // Clear permission cache
            app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

            Log::info('Permissions synced successfully for role: ' . $role->name);

            return back()->with('success', 'Permissions updated successfully');

        } catch (\Exception $e) {
            Log::error('Permission Update Error:', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return back()->withErrors('error','Failed to update permissions: ' . $e->getMessage());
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