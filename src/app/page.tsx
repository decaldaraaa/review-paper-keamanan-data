// File: src/app/page.tsx
import React from 'react';
import { 
  PageWrapper, 
  ArticleHeader, 
  Section, 
  GridInfo, 
  RelatedArticle, 
  ArticleFooter 
} from '../components/ArticleUI';

export default function ArticlePage() {
  return (
    <PageWrapper>
      
      {/* 1. HEADER ARTIKEL */}
      <ArticleHeader 
        title="Review Jurnal: Enhancing JWT Authentication and Authorization in Web Applications Based on User Behavior History"
        author="Kunto Rossindu Hidayattullah"
        date="Sains Data UNS"
        tags={["Keamanan Data", "Cybersecurity", "JSON Web Token"]}
      />

      {/* 2. PENDAHULUAN & MASALAH */}
      <Section title="Latar Belakang">
        <p>
          Dalam ekosistem pengembangan web modern, <em>JSON Web Tokens</em> (JWT) telah menjadi standar de facto untuk menangani autentikasi dan otorisasi karena sifatnya yang <em>stateless</em> dan efisien[cite: 1201]. Namun, terdapat celah keamanan signifikan: token ini tidak menyimpan informasi mengenai sejarah perilaku pengguna[cite: 1202]. 
        </p>
        <p>
          Hal ini menyebabkan risiko tinggi terhadap serangan <em>session hijacking</em> atau pencurian token. Jika sebuah token valid dicuri, sistem tidak dapat membedakan apakah akses tersebut dilakukan oleh pengguna asli atau penyusup. Penelitian oleh Ahmet Bucko dkk. (2023) ini mengusulkan solusi untuk meningkatkan kepercayaan (<em>trustworthiness</em>) identitas pengguna dengan mengevaluasi riwayat perilaku mereka secara dinamis[cite: 1203].
        </p>
      </Section>

      {/* 3. METODOLOGI: POIN & PERSENTASE */}
      <Section number="01" title="Metode Kalkulasi Kredibilitas">
        <p>
          Peneliti mengusulkan sistem penilaian otomatis yang mengevaluasi tiga parameter utama setiap kali pengguna melakukan interaksi login[cite: 1204, 1616]:
        </p>
        
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li><strong>Jumlah Percobaan (Retries):</strong> Menghitung berapa kali pengguna gagal memasukkan password[cite: 1619].</li>
          <li><strong>Konsistensi IP:</strong> Membandingkan alamat IP saat ini dengan riwayat login sebelumnya[cite: 1624].</li>
          <li><strong>User-Agent:</strong> Memastikan perangkat atau browser yang digunakan tetap konsisten[cite: 1628].</li>
        </ul>

        <p className="mt-4">
          Terdapat dua pendekatan yang diuji: sistem berbasis poin kumulatif dan sistem berbasis persentase normalisasi[cite: 1593]. Jika tingkat kepercayaan pengguna berada di bawah ambang batas (80%), sistem akan memicu <em>Challenge Generation</em> berupa pengiriman kode verifikasi ke email pengguna untuk membuktikan identitas aslinya sebelum token JWT diberikan[cite: 1657, 1669].
        </p>
      </Section>

      {/* 4. IMPLEMENTASI & TECH STACK */}
      <Section number="02" title="Implementasi Teknis">
        <p>
          Solusi ini diimplementasikan ke dalam sebuah layanan transaksi yang aman untuk menguji performa dan efektivitas algoritma penilaian risiko tersebut[cite: 1207]. Berikut adalah rincian teknologi yang digunakan:
        </p>
        
        <GridInfo items={[
          { name: "Backend Framework", desc: ".NET Version 6.0 dengan bahasa pemrograman C#[cite: 1206, 1502]." },
          { name: "Database Engine", desc: "PostgreSQL untuk menyimpan data kredensial dan state perilaku pengguna[cite: 1503]." },
          { name: "API Architecture", desc: "REST Technology dengan dokumentasi antarmuka melalui Swagger/OpenAPI[cite: 1503, 1505]." },
          { name: "ORM & Migration", desc: "Entity Framework Core untuk manajemen skema database melalui pendekatan Code-First[cite: 1506]." }
        ]} />
      </Section>

      {/* 5. FUTURE WORK */}
      <Section number="03" title="Pengembangan Selanjutnya">
        <p>
          Berdasarkan hasil pengujian, peneliti mengidentifikasi beberapa area pengembangan untuk penelitian di masa mendatang demi menyempurnakan sistem ini[cite: 1786]:
        </p>
        <ul className="space-y-3 text-slate-700">
          <li><strong>Adaptasi Mobile:</strong> Algoritma perlu disesuaikan agar tidak menghukum pengguna seluler yang sering mengalami perubahan IP dinamis secara wajar[cite: 1777].</li>
          <li><strong>Logging Skala Besar:</strong> Migrasi dari database relasional ke teknologi logging khusus seperti <em>Elastic Search</em> untuk pemrosesan data perilaku yang lebih cepat[cite: 1783, 1784].</li>
          <li><strong>Machine Learning:</strong> Penerapan <em>Reinforcement Learning</em> (RL) untuk mengoptimalkan penentuan bobot parameter secara otomatis berdasarkan pola ancaman terbaru[cite: 1773, 1776].</li>
        </ul>
      </Section>

      {/* 6. LINK KE ARTIKEL SEBELUMNYA (IPBD) */}
      <RelatedArticle 
        title="Membangun Fondasi Big Data: Skalabilitas, Fault Tolerance, dan Arsitektur Data Modern"
        desc="Eksplorasi mendalam mengenai karakteristik 5V Big Data, CAP Theorem, hingga strategi scaling sistem terdistribusi untuk menangani volume data raksasa."
        url="https://artikel-ipbd.vercel.app/"
      />

      {/* 7. DAFTAR PUSTAKA */}
      <ArticleFooter references={[
        "Ahmet Bucko, Kamer Vishi, Bujar Krasniqi, Blerim Rexha. <em>Enhancing JWT Authentication and Authorization in Web Applications Based on User Behavior History</em>. Computers (MDPI), 2023.",
        "M. Jones, J. Bradley, N. Sakimura. <em>RFC 7519: JSON Web Token (JWT)</em>. IETF, 2015.",
        "Taufiq Odhi Dwi Putra. <em>Materi Kuliah Keamanan Data: Autentikasi & Otorisasi</em>."
      ]} />

    </PageWrapper>
  );
}