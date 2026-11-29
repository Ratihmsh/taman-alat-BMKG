<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Instrument;

class InstrumentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Instrument::truncate();

        $instruments = [
            [
                'name' => 'Sangkar Meteorologi',
                'category' => 'Klimatologi & Suhu',
                'description' => "Bangunan kayu berbentuk rumah kecil bergisi-gisi yang dicat putih, dirancang khusus untuk melindungi peralatan termometer dari radiasi sinar matahari langsung dan hujan.",
                'function' => "Tempat meletakkan alat pengukur suhu dan kelembapan udara agar hasil pengukurannya akurat serta mewakili kondisi udara sekitar secara netral.",
                'working_principle' => "Dinding kisi-kisi memungkinkan udara bersirkulasi bebas ke dalam sangkar tanpa terpengaruh radiasi panas langsung dari matahari maupun pantulan panas tanah.",
                'image_path' => '/videos/sangkar_meteorologi.mp4',
                'audio_path' => null,
                'pitch' => 32.2,
                'yaw' => -36.3,
            ],
            [
                'name' => 'Psychrometer Standar',
                'category' => 'Kelembapan Udara',
                'description' => "Rangkaian dua termometer (termometer bola basah dan termometer bola kering) yang dipasang berdampingan di dalam sangkar meteorologi.",
                'function' => "Mengukur kelembapan relatif (relative humidity) dan titik embun udara berdasarkan selisih suhu bola kering dan bola basah.",
                'working_principle' => "Penguapan air dari kain kasa basah menyerap kalor sehingga suhu bola basah lebih rendah dari bola kering; selisih suhu ini dikonversi ke nilai kelembapan menggunakan tabel psikrometer.",
                'image_path' => '/images/psychrometer_standar.jpg',
                'audio_path' => null,
                'pitch' => 32.7,
                'yaw' => 19.1,
            ],
            [
                'name' => 'High Volume Air Sampler (HV Sampler)',
                'category' => 'Kualitas Udara',
                'description' => "Alat pengambil sampel udara berukuran besar yang menyedot udara luar dalam jumlah banyak melewati kertas filter khusus selama periode tertentu.",
                'function' => "Mengukur tingkat konsentrasi debu/partikulat halus (seperti PM10 atau PM2.5) di udara untuk analisis kualitas udara.",
                'working_principle' => "Motor hisap bertenaga tinggi menarik udara luar melewati filter membran dengan laju aliran terukur, sehingga partikel debu terperangkap dan ditimbang secara gravimetri di laboratorium.",
                'image_path' => '/videos/hv_sampler.mp4',
                'audio_path' => null,
                'pitch' => -30.8,
                'yaw' => -67.5,
            ],
            [
                'name' => 'Pyranometer',
                'category' => 'Radiasi Matahari',
                'description' => "Instrumen sensorik berbentuk kubah kaca bening dengan pelat penyerap di dalamnya yang ditempatkan di area terbuka.",
                'function' => "Mengukur total intensitas radiasi matahari (baik radiasi langsung maupun radiasi terhambur) yang jatuh pada permukaan datar.",
                'working_principle' => "Termopil di bawah pelat hitam menyerap radiasi dan menghasilkan gaya gerak listrik (tegangan mikrovolt) yang sebanding dengan fluks radiasi matahari global (W/m²).",
                'image_path' => '/videos/pyranometer.mp4',
                'audio_path' => null,
                'pitch' => 34.8,
                'yaw' => -12.3,
            ],
            [
                'name' => 'Panci Penguapan (Open Pan Evaporimeter)',
                'category' => 'Hidrologi & Evaporasi',
                'description' => "Panci logam berukuran besar berbentuk silinder terbuka yang diisi air dan dilengkapi dengan alat pengukur tinggi permukaan air (hook gauge) serta termometer air.",
                'function' => "Mengukur laju penguapan air (evaporation rate) secara langsung di udara terbuka dalam jangka waktu tertentu (biasanya harian).",
                'working_principle' => "Penurunan tinggi muka air di dalam bejana diukur menggunakan hook gauge mikrometer setiap 24 jam dengan memperhitungkan faktor penambahan dari curah hujan.",
                'image_path' => '/videos/panci_penguapan.mp4',
                'audio_path' => null,
                'pitch' => -8.2,
                'yaw' => 23.5,
            ],
            [
                'name' => 'Anemometer (Otomatis dan Manual)',
                'category' => 'Angin & Kecepatan',
                'description' => "Alat pengukur cuaca yang umumnya terdiri dari baling-baling/mangkuk (cup) yang berputar mengelilingi poros vertikal, serta penunjuk arah angin (wind vane).",
                'function' => "Mengukur kecepatan dan arah angin. Versi manual memerlukan pencatatan langsung oleh pengamat, sedangkan versi otomatis mencatat data kecepatan angin secara terus-menerus ke dalam data logger.",
                'working_principle' => "Mangkuk berputar sebanding dengan laju aliran angin, menghasilkan putaran mekanis atau pulsa optoelektronik yang dikonversi ke satuan knot atau m/s.",
                'image_path' => '/videos/anemometer.mp4',
                'audio_path' => null,
                'pitch' => 13.4,
                'yaw' => -89.4,
            ],
            [
                'name' => 'Campbell Stokes',
                'category' => 'Penyinaran Matahari',
                'description' => "Alat berbentuk bola kaca pejal yang berfungsi sebagai lensa cembung fokus untuk membiaskan sinar matahari ke kertas pias khusus di bawahnya.",
                'function' => "Mengukur durasi atau lama penyinaran matahari (sunshine duration) dalam sehari berdasarkan jejak gosong/terbakar pada kertas pias.",
                'working_principle' => "Bola kaca memfokuskan berkas radiasi langsung matahari ke permukaan kertas pias berskala jam. Jejak pembakaran yang terbentuk diukur panjangnya untuk menghitung total jam sinar surya terang.",
                'image_path' => '/videos/campbell_stokes.mp4',
                'audio_path' => null,
                'pitch' => -0.1,
                'yaw' => 53.0,
            ],
            [
                'name' => 'Automatic Rain Gauge (ARG) / Penakar Hujan Otomatis',
                'category' => 'Curah Hujan Otomatis',
                'description' => "Alat penakar curah hujan otomatis yang umumnya menggunakan mekanisme tipping bucket (jungkitan) atau weighing sensor di dalam corong penampungnya.",
                'function' => "Mengukur volume dan intensitas curah hujan secara real-time dan merekam datanya secara otomatis tanpa perlu pengamatan manual.",
                'working_principle' => "Air hujan masuk corong dan mengisi bejana jungkit kecil (kapasitas 0.5 mm). Saat penuh bejana terjungkit, memicu kontak reed switch magnetik yang tercatat sebagai satu pulsa data curah hujan.",
                'image_path' => '/videos/arg.mp4',
                'audio_path' => null,
                'pitch' => -8.5,
                'yaw' => -75.9,
            ],
            [
                'name' => 'Stasiun Cuaca Otomatis / Automatic Weather Station (AWS)',
                'category' => 'Observasi Otomatis',
                'description' => "Sistem terpadu gabungan dari berbagai sensor meteorologi (suhu, kelembapan, tekanan, angin, curah hujan, dll.) yang terhubung ke unit data logger dan pemancar data otomatis.",
                'function' => "Memantau, mengumpulkan, dan mengirimkan berbagai parameter cuaca secara otomatis, terintegrasi, dan terus-menerus dari jarak jauh (real-time monitoring).",
                'working_principle' => "Sensor-sensor digital mentransmisikan sinyal fisik ke micro-logger yang memproses, menyimpan, dan mengirimkan paket data telemetri (GPRS/Satelit) ke pusat data BMKG setiap 10-60 menit.",
                'image_path' => '/images/automatic_weather_station.jpg',
                'audio_path' => null,
                'pitch' => -10.9,
                'yaw' => 74.6,
            ],
            [
                'name' => 'Ombrometer',
                'category' => 'Curah Hujan Manual',
                'description' => "Alat penakar hujan konvensional (manual) berbentuk silinder/tabung dengan corong penampung air di bagian atasnya.",
                'function' => "Mengukur jumlah curah hujan harian secara manual dengan cara mengukur volume air yang tertampung menggunakan gelas ukur berskala.",
                'working_principle' => "Air hujan tertampung di tabung kolektor standar luas 100 cm². Pada waktu pengamatan (07.00 WS), kran dibuka dan air dituangkan ke gelas ukur khusus berskala milimeter (mm).",
                'image_path' => '/videos/ombrometer.mp4',
                'audio_path' => null,
                'pitch' => 27.7,
                'yaw' => 42.1,
            ],
        ];

        foreach ($instruments as $data) {
            Instrument::create($data);
        }
    }
}
