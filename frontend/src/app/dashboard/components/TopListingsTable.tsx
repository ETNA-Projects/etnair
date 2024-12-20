import React from 'react';
import { TopListing } from '../../../interfaces/dashboard/topListing.interface';

interface Props {
  listings?: TopListing[];
}

const TopListingsTable: React.FC<Props> = ({ listings }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prix</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Localisation</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Réservations</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {listings?.map((listing) => (
            <tr key={listing.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                <a href={`/listings/public-listings/${listing.id}`} className="text-blue-500 hover:underline">
                  {listing.title}
                </a>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{listing.propertytype.toUpperCase()}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{listing.price}€</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{listing.country}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{listing.bookings.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopListingsTable;
