import Head from 'next/head'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>NexusData AI - Premium Datasets for Machine Learning</title>
        <meta name="description" content="High-quality, curated datasets for AI and machine learning applications" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />
      <Hero />
      <Services />
      <Contact />
      <Footer />
    </div>
  )
}