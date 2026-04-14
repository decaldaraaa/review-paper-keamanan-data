// File: src/components/ArticleUI.tsx
import React from 'react';

// Komponen Pembungkus Utama (Background)
export const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
    <article className="max-w-4xl mx-auto bg-white/80 backdrop-blur-sm p-8 md:p-14 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 text-slate-800 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
      {children}
    </article>
  </main>
);

// Komponen Bagian Atas (Judul & Profil)
export const ArticleHeader = ({ title, author, date, tags }: { title: string, author: string, date: string, tags: string[] }) => (
  <header className="mb-12 text-center">
    <div className="flex flex-wrap justify-center gap-2 mb-6">
      {tags.map(tag => (
        <span key={tag} className="px-3 py-1 text-xs font-bold tracking-wider text-blue-700 uppercase bg-blue-100 rounded-full">{tag}</span>
      ))}
    </div>
    <h1 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-800 to-slate-900">
      {title}
    </h1>
    <div className="flex items-center justify-center space-x-4 mt-8 pb-8 border-b border-slate-200">
      <img 
        src="/images/profil1.jpg" 
        alt={`Avatar ${author}`} 
        className="w-15 h-15 rounded-full shadow-md border-2 border-black" 
      />
      <div className="text-left">
        <p className="text-base font-bold text-slate-900">{author}</p>
        <p className="text-sm text-slate-500 font-medium">{date}</p>
      </div>
    </div>
  </header>
);

// Komponen untuk Tiap Sub-Judul (BAB)
export const Section = ({ number, title, children }: { number?: string, title: string, children: React.ReactNode }) => (
  <div className="mt-12 mb-6 text-slate-700 leading-relaxed text-lg text-justify space-y-4">
    {number ? (
      <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
        <span className="bg-blue-100 text-blue-700 p-2 rounded-lg text-sm">{number}</span>
        {title}
      </h2>
    ) : (
      <div className="bg-blue-50/50 border-l-4 border-blue-500 p-2 rounded-r-2xl mb-8 -mx-6 md:mx-0 pl-6">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">{title}</h2>
      </div>
    )}
    {children}
  </div>
);

// Komponen Khusus Grid (Dulu Grid5V, disesuaikan menjadi lebih fleksibel)
export const GridInfo = ({ items }: { items: { name: string, desc: string }[] }) => (
  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 mb-8 text-base">
    {items.map((item, idx) => (
      <li key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
        <strong className="block text-blue-700 mb-1">{item.name}</strong> {item.desc}
      </li>
    ))}
  </ul>
);

// Komponen Daftar Pustaka
export const ArticleFooter = ({ references }: { references: string[] }) => (
  <footer className="mt-16 pt-8 border-t-2 border-slate-100">
    <h3 className="text-lg font-extrabold text-slate-900 mb-4 uppercase tracking-wider">Referensi Jurnal</h3>
    <ul className="space-y-3 text-sm text-slate-500 pl-4 list-decimal marker:text-blue-500 marker:font-bold">
      {references.map((ref, idx) => (
        <li key={idx} className="hover:text-blue-600 transition-colors" dangerouslySetInnerHTML={{ __html: ref }} />
      ))}
    </ul>
  </footer>
);

// Tambahkan komponen ini ke dalam src/components/ArticleUI.tsx

export const RelatedArticle = ({ title, desc, url }: { title: string, desc: string, url: string }) => (
  <a 
    href={url} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="block mt-16 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl hover:shadow-lg transition-all group"
  >
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="flex-1">
        <h4 className="text-xs font-bold text-blue-600 uppercase tracking-[0.2em] mb-2">Baca Artikel Lainnya</h4>
        <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-tight">
          {title}
        </h3>
        <p className="text-slate-600 mt-2 text-sm line-clamp-2">
          {desc}
        </p>
      </div>
      <div className="flex items-center text-blue-600 font-bold text-sm whitespace-nowrap">
        Buka Artikel
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>
  </a>
);