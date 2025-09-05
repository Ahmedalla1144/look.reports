<?php

namespace App\Traits;

trait HasUpdateHandler
{
    public function handleUpdate($model, $request) {
        try {
            $model->fill($request->validated());
            if($model->isClean()) {
                return redirect()->back()->with('info', 'No Changes were made!');
            }
            $model->save();
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Movie Update failed' . $e->getMessage());
        }
        $name = $model->name;
        return redirect()->route('reports.lastReport')->with('success', "Movie $name Updated Success.");
    }
}
