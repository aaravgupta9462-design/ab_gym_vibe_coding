import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { db } from "@/lib/db";
import { MapPin, Phone, Mail, Clock, Star } from "lucide-react";
import Link from "next/link";

export const revalidate = 0; // Fresh locations on query

interface LocationsPageProps {
  searchParams: Promise<{
    search?: string;
    city?: string;
  }>;
}

export default async function LocationsPage({ searchParams }: LocationsPageProps) {
  const params = await searchParams;
  const searchVal = params.search || "";
  const cityVal = params.city || "";

  // Query database applying city and text search criteria
  const locations = await db.gymLocation.findMany({
    where: {
      active: true,
      city: cityVal ? { equals: cityVal } : undefined,
      OR: searchVal ? [
        { name: { contains: searchVal } },
        { address: { contains: searchVal } },
        { city: { contains: searchVal } }
      ] : undefined
    },
    orderBy: { rating: "desc" }
  });

  // Query unique cities to build the filter selector
  const distinctCities = await db.gymLocation.findMany({
    select: { city: true },
    distinct: ["city"]
  });

  return (
    <>
      <Navbar />
      <main style={{ padding: "4rem 0", minHeight: "80vh" }}>
        <style dangerouslySetInnerHTML={{__html: `
          .filter-bar {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            border-radius: var(--radius-lg);
            padding: 1.5rem;
            margin-bottom: 3rem;
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
          }
          .filter-item {
            flex: 1;
            min-width: 220px;
          }
          .locations-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 2rem;
          }
          .loc-card-img {
            height: 180px;
            width: 100%;
            object-fit: cover;
            border-radius: var(--radius-md) var(--radius-md) 0 0;
            border-bottom: 1px solid var(--border-color);
          }
          .loc-details-list {
            margin-top: 1.25rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            font-size: 0.9rem;
          }
          .loc-detail-row {
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
            color: var(--text-secondary);
          }
          .loc-detail-row svg {
            color: var(--primary);
            flex-shrink: 0;
            margin-top: 0.15rem;
          }
          .rating-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            background: rgba(245, 158, 11, 0.15);
            color: var(--accent);
            font-weight: 600;
            padding: 0.25rem 0.5rem;
            border-radius: var(--radius-sm);
            font-size: 0.8rem;
            flex-shrink: 0;
          }
        `}} />

        <div className="container">
          <div style={{ marginBottom: "3rem" }}>
            <div className="badge badge-primary" style={{ marginBottom: "1rem" }}>Gym Network</div>
            <h1>Franchise Locations</h1>
            <p className="text-muted" style={{ marginTop: "0.25rem", maxWidth: "600px" }}>
              Find your nearest AB Fitness center. Work out anywhere in India with our multi-center access cards.
            </p>
          </div>

          {/* Search and Filters Bar */}
          <form method="GET" action="/locations" className="filter-bar">
            <div className="filter-item">
              <input
                type="text"
                name="search"
                defaultValue={searchVal}
                placeholder="Search by center name, city, address..."
                className="form-input"
              />
            </div>
            <div className="filter-item">
              <select name="city" defaultValue={cityVal} className="form-select">
                <option value="">All Cities</option>
                {distinctCities.map((c) => (
                  <option key={c.city} value={c.city}>{c.city}</option>
                ))}
              </select>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button type="submit" className="btn btn-primary">Search</button>
              {(searchVal || cityVal) && (
                <Link href="/locations" className="btn btn-secondary">Clear</Link>
              )}
            </div>
          </form>

          {/* Locations Display */}
          {locations.length > 0 ? (
            <div className="locations-grid">
              {locations.map((loc) => {
                const amenitiesList: string[] = JSON.parse(loc.amenities);
                return (
                  <div key={loc.id} className="card animate-fade-in" style={{ padding: 0 }}>
                    {loc.imageUrl && (
                      <img src={loc.imageUrl} alt={loc.name} className="loc-card-img" />
                    )}
                    <div style={{ padding: "1.5rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                        <h3 style={{ fontSize: "1.2rem", fontWeight: 700 }}>{loc.name}</h3>
                        <div className="rating-badge">
                          <Star size={12} fill="var(--accent)" /> {loc.rating.toFixed(1)}
                        </div>
                      </div>
                      
                      <div className="loc-details-list">
                        <div className="loc-detail-row">
                          <MapPin size={16} />
                          <span>{loc.address}, {loc.city}, {loc.state}</span>
                        </div>
                        {loc.phone && (
                          <div className="loc-detail-row">
                            <Phone size={16} />
                            <span>{loc.phone}</span>
                          </div>
                        )}
                        {loc.email && (
                          <div className="loc-detail-row">
                            <Mail size={16} />
                            <span>{loc.email}</span>
                          </div>
                        )}
                        <div className="loc-detail-row">
                          <Clock size={16} />
                          <span>{loc.timings}</span>
                        </div>
                      </div>

                      {/* Amenities Badges */}
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1.5rem" }}>
                        {amenitiesList.map((a, idx) => (
                          <span key={idx} className="badge badge-secondary" style={{ fontSize: "0.65rem", padding: "0.15rem 0.4rem" }}>
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="card text-center text-muted" style={{ padding: "4rem 2rem" }}>
              <p style={{ fontSize: "1.1rem" }}>No gym locations found matching your filters.</p>
              <Link href="/locations" className="btn btn-outline" style={{ marginTop: "1.25rem" }}>View All Locations</Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
