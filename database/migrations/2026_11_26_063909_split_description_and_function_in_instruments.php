<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\Instrument;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $instruments = Instrument::all();
        foreach ($instruments as $inst) {
            $desc = $inst->description ?? '';
            if (empty($inst->function) && preg_match('/Fungsi:\s*(.*)$/is', $desc, $matches)) {
                $cleanedDesc = trim(preg_replace('/Fungsi:\s*.*$/is', '', $desc));
                $functionText = trim($matches[1]);

                $inst->update([
                    'description' => $cleanedDesc,
                    'function' => $functionText,
                ]);
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // No need to reverse as function field is preserved
    }
};
