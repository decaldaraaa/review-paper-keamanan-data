// File: src/app/page.tsx
import React from 'react';
// PERHATIKAN: Saya menambahkan RelatedArticle di dalam kurung kurawal import ini
import { PageWrapper, ArticleHeader, Section, GridInfo, RelatedArticle, ArticleFooter } from '../components/ArticleUI';

export default function ArticlePage() {
  return (
    <PageWrapper>
      
      {/* 1. HEADER ARTIKEL */}
      <ArticleHeader 
        title="Review Jurnal: Autentikasi JWT Berbasis Perilaku Pengguna"
        author="Kunto Rossindu Hidayattullah"
        date="Sains Data UNS"
        tags={["Keamanan Data", "Cybersecurity", "JSON Web Token"]}
      />

      {/* 2. KONTEN PENDAHULUAN */}
      <Section title="Latar Belakang yang Diangkat">
        <p>
          Seiring pesatnya perkembangan layanan web modern, kebutuhan akan sistem autentikasi dan otorisasi yang aman menjadi sangat krusial. Saat ini, <strong>JSON Web Tokens (JWT)</strong> berdasarkan standar RFC 7519 telah diadopsi secara luas sebagai standar industri untuk menangani sesi pengguna tanpa membebani server (<em>stateless</em>).
        </p>
        <p>
          Meskipun sangat efisien, JWT memiliki celah konseptual. Token JWT standar bersifat statis dan <strong>tidak menyimpan informasi mengenai sejarah perilaku pengguna (<em>user behavior history</em>)</strong>. Artinya, jika sebuah token berhasil dicuri oleh peretas, sistem tidak memiliki mekanisme bawaan untuk mencurigai anomali tersebut karena tokennya dianggap sah. Oleh karena itu, penelitian yang dilakukan oleh Ahmet Bucko dkk ini bertujuan untuk meningkatkan tingkat kepercayaan (<em>trustworthiness</em>) autentikasi dengan cara mengevaluasi kebiasaan <em>login</em> pengguna.
        </p>
      </Section>

      {/* 3. METODE YANG DIUSULKAN */}
      <Section number="01" title="Metode yang Diusulkan">
        <p>
          Penelitian ini mengusulkan sebuah pendekatan autentikasi dinamis di mana pengguna "mengatur" sendiri Tingkat Kepercayaan (<em>Level of Credibility</em>) mereka berdasarkan perilaku interaksi dengan sistem. Sistem akan mengevaluasi tiga parameter utama saat pengguna mencoba <em>login</em> menggunakan rumus matematis berbasis persentase:
        </p>
        
        <ul className="list-disc pl-6 space-y-2 mt-4 text-slate-700">
          <li><strong>Jumlah Percobaan Login (Number of Retries):</strong> Keberhasilan login di percobaan pertama mendapat poin maksimal (70%). Kegagalan berulang akan mereset persentase ke 0%.</li>
          <li><strong>Konsistensi IP Address:</strong> Login dari IP yang sama dengan sesi sebelumnya menambah nilai (20%), sedangkan pergantian IP secara drastis akan membatalkan poin.</li>
          <li><strong>Tipe User-Agent:</strong> Penggunaan browser atau perangkat yang sama memberikan tambahan bobot (10%).</li>
        </ul>

        <p className="mt-4 font-medium text-blue-800 bg-blue-50 p-4 rounded-xl border border-blue-100">
          <strong>Mekanisme Keputusan:</strong> Jika total persentase kepercayaan mencapai <strong>di atas 80%</strong>, token JWT langsung diterbitkan. Jika di bawah 80%, sistem memicu <em>Challenge Generation</em> berupa pengiriman kode rahasia ke <em>e-mail</em> pengguna sebagai verifikasi ekstra.
        </p>
      </Section>

      {/* 4. TECH STACK IMPLEMENTASI */}
      <Section number="02" title="Tech Stack untuk Implementasi">
        <p>
          Untuk membuktikan kelayakan teori ini, peneliti membangun sebuah arsitektur <em>prototype</em> layanan transaksi yang aman. Teknologi yang digunakan sangat relevan dengan ekosistem pengembangan perangkat lunak <em>enterprise</em> saat ini:
        </p>
        
        <GridInfo items={[
          { name: "Framework & Bahasa", desc: "Aplikasi dibangun di atas .NET Version 6.0 menggunakan bahasa pemrograman C#." },
          { name: "Database Engine", desc: "PostgreSQL digunakan untuk menyimpan data kredensial dan riwayat pengguna." },
          { name: "Arsitektur API", desc: "Menggunakan pendekatan RESTful API dengan representasi antarmuka SWAGGER (OpenAPI)." },
          { name: "ORM & Service", desc: "Entity Framework Core (Code-First) dan Background Worker untuk task asinkron." }
        ]} />
      </Section>

      {/* 5. FUTURE WORK */}
      <Section number="03" title="Pengembangan Selanjutnya (Future Work)">
        <p>
          Meskipun metode autentikasi berbasis perilaku ini terbukti meningkatkan keamanan, terdapat beberapa batasan yang membuka ruang bagi pengembangan sistem di masa depan:
        </p>
        <ul className="list-decimal pl-6 space-y-3 mt-4 text-slate-700">
          <li>
            <strong>Adaptasi untuk Pengguna Mobile:</strong> Sistem saat ini cukup "menghukum" pengguna yang IP <em>address</em>-nya sering berubah. Diperlukan toleransi algoritma khusus bagi pengguna jaringan seluler (4G/5G) yang IP-nya sangat dinamis.
          </li>
          <li>
            <strong>Penerapan Log Management Khusus:</strong> Menyimpan riwayat perilaku di database relasional biasa (seperti PostgreSQL) akan membebani sistem jika skala pengguna sangat besar. Sangat disarankan untuk bermigrasi ke sistem <em>logging</em> khusus seperti <strong>Elastic Search</strong>.
          </li>
          <li>
            <strong>Integrasi Machine Learning:</strong> Alih-alih menggunakan parameter persentase statis yang ditulis manual, pendekatan <em>Reinforcement Learning</em> (RL) dapat diterapkan agar sistem keamanan bisa belajar dan beradaptasi mandiri terhadap pola serangan siber terbaru.
          </li>
        </ul>
      </Section>

      {/* 6. KESIMPULAN */}
      <Section number="04" title="Kesimpulan">
        <p>
          Model keamanan data tidak lagi cukup hanya dengan mengandalkan <em>password</em> yang benar. Autentikasi JWT yang diperkuat dengan analisis <em>user behavior</em> menawarkan jalan tengah yang sangat efisien: memberikan pengalaman akses instan bagi pengguna sah yang perilakunya wajar, sekaligus membangun dinding verifikasi tebal ketika terdeteksi aktivitas yang mencurigakan.
        </p>
      </Section>

      {/* 7. KOTAK ARTIKEL TERKAIT (Ini yang baru ditambahkan) */}
      <RelatedArticle 
        title="Membangun Fondasi Big Data: Skalabilitas, Fault Tolerance, dan Arsitektur Data Modern"
        desc="Eksplorasi mendalam mengenai karakteristik 5V Big Data, CAP Theorem, hingga strategi scaling sistem terdistribusi untuk menangani volume data raksasa."
        url="https://artikel-ipbd.vercel.app/"
      />

      {/* 8. DAFTAR PUSTAKA */}
      <ArticleFooter references={[
        "Ahmet Bucko, Kamer Vishi, Bujar Krasniqi, Blerim Rexha. <em>Enhancing JWT Authentication and Authorization in Web Applications Based on User Behavior History</em>. Computers (MDPI), 2023. DOI: 10.3390/computers12040078",
        "M. Jones, J. Bradley, N. Sakimura. <em>RFC 7519: JSON Web Token (JWT)</em>. Internet Engineering Task Force (IETF), 2015."
      ]} />

    </PageWrapper>
  );
}