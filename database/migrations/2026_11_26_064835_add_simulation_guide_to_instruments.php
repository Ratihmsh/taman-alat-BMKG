<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('instruments', function (Blueprint $table) {
            $table->string('guide_title')->nullable()->after('working_principle');
            $table->text('observer_tips')->nullable()->after('guide_title');
            $table->json('simulation_steps')->nullable()->after('observer_tips');
            $table->json('measurement_parameters')->nullable()->after('simulation_steps');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('instruments', function (Blueprint $table) {
            $table->dropColumn(['guide_title', 'observer_tips', 'simulation_steps', 'measurement_parameters']);
        });
    }
};
