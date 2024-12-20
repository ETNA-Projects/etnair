'use client';

import './globals.css';
import Navbar from '../components/layout/Navbar/Navbar';
import Footer from '../components/layout/Footer/Footer';
import MainContent from '../components/MainContent/MainContent';
import AppProviders from '../components/AppProviders/AppProviders';
import Head from 'next/head';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Utilisez Head pour définir les métadonnées */}
      <Head>
        <title>ETNAir</title>
        <meta
          name="description"
          content="The best place to find accommodation"
        />
      </Head>
      <html lang="fr">
        <body
          style={{
            margin: 0,
            fontFamily: 'var(--font-geist-sans)',
            backgroundColor: '#FFFFFF',
          }}
        >
          <AppProviders>
            <Navbar />
            <div style={{ marginTop: '64px' }}></div>
            <MainContent>{children}</MainContent>
            <Footer />
          </AppProviders>
        </body>
      </html>
    </>
  );
}
