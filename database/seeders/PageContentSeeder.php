<?php

namespace Database\Seeders;

use App\Models\PageContent;
use Illuminate\Database\Seeder;

class PageContentSeeder extends Seeder
{
    public function run(): void
    {
        $defaults = [
            'hero' => [
                'hero_label' => 'Mengenal Cuaca Lebih Dekat dengan',
                'hero_title' => 'Taman Alat BMKG',
                'hero_highlight' => 'Platform Edukasi Digital',
                'hero_subtitle' => 'Platform edukasi digital yang memberikan pengalaman imersif untuk mengeksplorasi berbagai instrumen meteorologi, klimatologi, dan geofisika.',
                'hero_cta_explore' => 'Mulai Eksplorasi 360°',
                'hero_cta_explore_url' => '/virtual-tour',
                'hero_cta_about' => 'Pelajari Lebih Lanjut',
                'hero_cta_about_url' => '#tentang',
            ],
            'about' => [
                'about_title' => 'Tentang Taman Alat',
                'about_heading' => 'Pusat Observasi Cuaca & Iklim',
                'about_text1' => 'Taman Alat BMKG (Badan Meteorologi, Klimatologi, dan Geofisika) adalah area observasi terbuka yang dirancang khusus untuk meletakkan berbagai instrumen pengukur unsur-unsur cuaca dan iklim secara akurat dan terstandarisasi.',
                'about_text2' => 'Melalui website ini, kami bertujuan untuk mendekatkan ilmu meteorologi kepada masyarakat, pelajar, dan akademisi dengan menghadirkan simulasi kunjungan nyata melalui teknologi Virtual Reality 360 derajat.',
                'about_image_alt' => 'Gambar Stasiun BMKG',
            ],
            'facilities' => [
                'facility_1_title' => 'Tinjauan 360°',
                'facility_1_desc' => 'Jelajahi seluruh area taman alat seolah-olah Anda berada di lokasi secara langsung dengan kontrol penuh.',
                'facility_2_title' => 'Informasi Detail Alat',
                'facility_2_desc' => 'Klik pada instrumen mana pun untuk melihat nama, fungsi, gambar detail, dan cara kerja alat tersebut.',
                'facility_3_title' => 'Panduan Audio',
                'facility_3_desc' => 'Dengarkan narasi suara yang menjelaskan spesifikasi dan kegunaan setiap alat untuk kemudahan edukasi.',
            ],
            'features' => [
                'feature_1_title' => 'Virtual Tour 360°',
                'feature_1_desc' => 'Jelajahi seluruh panorama taman alat interaktif seolah berkunjung langsung ke stasiun BMKG.',
                'feature_2_title' => 'Simulasi & Cara Kerja Alat',
                'feature_2_desc' => 'Pelajari mekanisme pengukuran cuaca, sensor atmosfer, dan simulasi fisik interaktif.',
                'feature_3_title' => 'Cuaca Real-Time Stasiun',
                'feature_3_desc' => 'Akses data observasi suhu, kelembapan, curah hujan, dan angin terkini dari Stasiun BMKG.',
                'feature_4_title' => 'Panduan Audio Edukatif',
                'feature_4_desc' => 'Dengarkan penjelasan suara yang ramah untuk kemudahan belajar siswa, mahasiswa, dan publik.',
            ],
            'footer' => [
                'footer_station_name' => 'STASIUN METEOROLOGI',
                'footer_station_subname' => 'KELAS I JUANDA SIDOARJO',
                'footer_description' => 'Unit Pelaksana Teknis Badan Meteorologi, Klimatologi, dan Geofisika yang menyediakan informasi cuaca penerbangan dan publik secara akurat and real-time untuk wilayah Jawa Timur.',
                'footer_tagline' => 'Unit Pelaksana Teknis Badan Meteorologi, Klimatologi, dan Geofisika yang menyediakan informasi cuaca penerbangan dan publik secara akurat and real-time untuk wilayah Jawa Timur.',
                'footer_instagram_url' => 'https://instagram.com/infobmkgjuanda',
                'footer_twitter_url' => 'https://twitter.com/infobmkgjuanda',
                'footer_facebook_url' => 'https://facebook.com/infobmkgjuanda',
                'footer_nav_title' => 'NAVIGASI & LAYANAN',
                'footer_nav_links' => json_encode([
                    ['label' => 'Beranda', 'url' => '/'],
                    ['label' => 'Virtual Tour 360°', 'url' => '/virtual-tour'],
                    ['label' => 'Informasi Alat', 'url' => '/informasi-alat'],
                    ['label' => 'Cuaca Terkini', 'url' => '/#cuaca'],
                    ['label' => 'Tentang Taman Alat', 'url' => '/#tentang'],
                    ['label' => 'FAQ & Bantuan', 'url' => '/#faq'],
                    ['label' => 'Portal Akses Admin', 'url' => '/login'],
                ]),
                'footer_services_title' => '',
                'footer_services_links' => json_encode([]),
                'footer_contact_title' => 'KONTAK INSTANSI',
                'footer_address' => 'Jl. Raya Bandara Juanda, Kec. Sedati, Kabupaten Sidoarjo, Jawa Timur, Kode Pos 61253',
                'footer_map_url' => 'https://www.google.com/maps/search/?api=1&query=Stasiun+Meteorologi+Kelas+I+Juanda+Sidoarjo',
                'footer_phone' => '(031) 8667540',
                'footer_phone_24h' => '(031) 8668989',
                'footer_email' => 'stamet.juanda@bmkg.go.id',
            ],
            'faq' => [
                'faq_1_q' => 'Apa fungsi utama taman alat BMKG?',
                'faq_1_a' => 'Taman alat BMKG berfungsi sebagai lokasi terbuka berstandar internasional untuk menempatkan berbagai sensor dan instrumen observasi cuaca dan iklim (seperti suhu, kelembapan, tekanan, angin, radiasi matahari, dan curah hujan) secara akurat tanpa terhalang gedung atau pohon.',
                'faq_2_q' => 'Mengapa penakar hujan atau sangkar cuaca harus diletakkan di atas rumput pendek?',
                'faq_2_a' => 'Rumput pendek alami mencegah pantulan radiasi panas buatan (seperti pada semen atau aspal) serta mencegah cipratan air tanah yang dapat merusak akurasi sensor termometer dan penakar hujan, sesuai pedoman WMO (World Meteorological Organization).',
                'faq_3_q' => 'Bagaimana cara menggunakan virtual tour 360° ini?',
                'faq_3_a' => 'Cukup buka menu Virtual Tour 360°, lalu klik-tahan dan geser layar untuk melihat ke segala arah. Klik pada titik penanda merah di dekat alat untuk melihat nama, foto detail, penjelasan fungsi, dan audio panduannya.',
                'faq_4_q' => 'Apakah data cuaca di website ini diperbarui secara berkala?',
                'faq_4_a' => 'Ya, data cuaca terhubung langsung dengan layanan pengamatan dan prakiraan resmi BMKG yang diperbarui secara otomatis setiap beberapa jam.',
            ],
        ];

        foreach ($defaults as $group => $items) {
            foreach ($items as $key => $value) {
                PageContent::updateOrCreate(
                    ['key' => $key],
                    ['value' => $value, 'group' => $group]
                );
            }
        }
    }
}
