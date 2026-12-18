<?php

use Illuminate\Database\Migrations\Migration;
use App\Models\Instrument;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $jsonPath = database_path('seeders/pedoman_data.json');
        if (!file_exists($jsonPath)) {
            return;
        }

        $pedomanData = json_decode(file_get_contents($jsonPath), true);
        if (!$pedomanData) {
            return;
        }

        $instruments = Instrument::all();
        foreach ($instruments as $inst) {
            $name = strtolower($inst->name);
            $matched = null;

            foreach ($pedomanData as $key => $pData) {
                if (str_contains($name, $key)) {
                    $matched = $pData;
                    break;
                }
            }

            if ($matched) {
                $inst->update([
                    'guide_title' => $matched['judul'] ?? null,
                    'observer_tips' => $matched['tipsObserver'] ?? null,
                    'simulation_steps' => $matched['alurSimulasi'] ?? null,
                    'measurement_parameters' => $matched['parameterUtama'] ?? null,
                    // If working_principle or function was empty, seed from pedoman
                    'working_principle' => $inst->working_principle ?: ($matched['prinsipKerja'] ?? null),
                    'function' => $inst->function ?: ($matched['ringkasan'] ?? null),
                ]);
            }
        }

        if (file_exists($jsonPath)) {
            unlink($jsonPath);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
