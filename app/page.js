import Link from 'next/link';
import HomeSections from '@/components/HomeSections';
import PackageGrid from '@/components/PackageGrid';
export default function Home() {
  return (<div className="space-y-12">
  <section className="rounded-box bg-secondary bg-cover bg-center p-10 text-secondary-content md:p-16" style={{ backgroundImage: "linear-gradient(rgba(35,55,32,.8), rgba(35,55,32,.8)), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg2Gyfw5ycDcTtwDgDPd2NoWO1TUHIY1oPZhvWfZDqJatS2a6nvOw5W5k&s=10')" }}>
      <h1 className="text-4xl font-bold md:text-6xl">Feed every guest well</h1>
      <p className="my-4 max-w-xl">Compare catering packages, book for your event and pay after it is served.</p>
      <div className="flex flex-wrap gap-3"><Link href="/packages" className="btn btn-primary">Explore Catering Services</Link><Link href="/contact" className="btn">Become a Catering Partner</Link></div>
    </section>
    <section className="space-y-4"><h2 className="text-3xl font-bold">Featured packages</h2><PackageGrid /><Link href="/packages" className="btn btn-outline">All packages</Link></section>
    <HomeSections />
  </div>);
}
