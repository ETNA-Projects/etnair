import React from 'react';
import { TopListing } from '../../../interfaces/dashboard/topListing.interface';

interface Props {
  listings?: TopListing[];
}

const TopListingsTable: React.FC<Props> = ({ listings }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg shadow-lg overflow-hidden">
        <thead className="bg-gradient-to-r from-blue-100 to-blue-200">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider border-b-2 border-blue-200">Titre</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider border-b-2 border-blue-200">Type</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider border-b-2 border-blue-200">Prix</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider border-b-2 border-blue-200">Localisation</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider border-b-2 border-blue-200">Réservations</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {listings?.map((listing) => (
            <tr key={listing.id} className="hover:bg-gray-50 transition-colors duration-150">
              <td className="px-6 py-4 whitespace-nowrap">
                <a href={`/listings/public-listings/${listing.id}`} className="text-blue-600 hover:text-blue-800 font-medium hover:underline transition-colors duration-150">
                  {listing.title}
                </a>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-600">{listing.propertytype.toUpperCase()}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-600">{listing.price}€</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-600">{listing.country}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-600">{listing.bookings.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopListingsTable;
