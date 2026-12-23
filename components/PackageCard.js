import Link from 'next/link';
export default function PackageCard({ p }) {
  return (<article className="card h-full bg-base-200 shadow-sm transition hover:-translate-y-1">
    <img src={p.image} alt={p.name} className="h-48 w-full rounded-t-box object-cover" />
    <div className="card-body"><span className="badge badge-secondary">{p.category}</span><h3 className="card-title">{p.name}</h3>
      <p className="line-clamp-2">{p.description}</p><p><b>{p.pricePerPerson} BDT</b> / person · min {p.minGuests}</p>
      <Link href={`/packages/${p._id}`} className="btn btn-primary">View Details</Link></div>
  </article>);
}
