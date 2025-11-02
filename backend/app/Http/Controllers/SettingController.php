<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SettingController extends Controller
{
    public function index()
    {
        $settings = Setting::whereIn('key', ['hero_title', 'hero_description', 'hero_image'])->get();
        
        return response()->json([
            'title' => $settings->where('key', 'hero_title')->first()?->value ?? 'Swift Link: Your Ultimate URL Shortener',
            'description' => $settings->where('key', 'hero_description')->first()?->value ?? 'Transform long URLs into concise, shareable links. Track clicks, manage your links, and enhance your online presence with our powerful URL shortening service.',
            'image_url' => $settings->where('key', 'hero_image')->first() 
                ? asset('storage/' . $settings->where('key', 'hero_image')->first()->value) 
                : '/link-illustration.svg'
        ]);
    }

    public function update(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string|max:1000',
        ]);

        Setting::updateOrCreate(
            ['key' => 'hero_title'],
            ['value' => $request->title]
        );

        Setting::updateOrCreate(
            ['key' => 'hero_description'],
            ['value' => $request->description]
        );

        return response()->json([
            'message' => 'Settings updated successfully'
        ]);
    }

    public function getHeroImage()
    {
        $setting = Setting::where('key', 'hero_image')->first();
        return response()->json([
            'image_url' => $setting ? asset('storage/' . $setting->value) : '/link-illustration.svg'
        ]);
    }

    public function updateHeroImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,gif|max:5120' // 5MB limit
        ]);

        try {
            if ($request->hasFile('image')) {
                // Delete old image if exists
                $oldSetting = Setting::where('key', 'hero_image')->first();
                if ($oldSetting && Storage::disk('public')->exists($oldSetting->value)) {
                    Storage::disk('public')->delete($oldSetting->value);
                }

                // Store new image
                $path = $request->file('image')->store('hero-images', 'public');
                
                Setting::updateOrCreate(
                    ['key' => 'hero_image'],
                    ['value' => $path]
                );

                return response()->json([
                    'message' => 'Hero image updated successfully',
                    'image_url' => asset('storage/' . $path)
                ]);
            }

            return response()->json(['message' => 'No image file provided'], 400);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error uploading image: ' . $e->getMessage()], 500);
        }
    }
} 