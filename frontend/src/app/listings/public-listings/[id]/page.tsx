'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ListingService from '@/services/listing.service';
import BookingService from '@/services/booking.service';
import { Listing } from '@/models/listing.model';
import AvailabilityCalendar from '../components/Calendar/AvailabilityCalendar';
import { ChevronDown, Plus, Minus } from 'lucide-react';
import Modal from 'react-modal';
import styles from './PublicListingsDetails.module.css';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { BookingStatus } from "@/types/enums";

if (typeof window !== 'undefined') {
  Modal.setAppElement('body');
}

const PublicListingsDetails = () => {
  const { id } = useParams();
  const [listing, setListing] = useState<Listing | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedDates, setSelectedDates] = useState<[Date | null, Date | null]>([null, null]);
  const [totalPrice, setTotalPrice] = useState<number>(0);

  // États pour le nombre de voyageurs
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [babies, setBabies] = useState(0);
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);

  // États pour le chargement et les erreurs de réservation
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  useEffect(() => {
    const fetchListing = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const fetchedListing = await ListingService.getListingById(id);
        setListing(fetchedListing);
      } catch (err: any) {
        console.error("Erreur lors de la récupération de l'annonce :", err);
        setError('Impossible de récupérer les détails de cette annonce.');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchListing();
    }
  }, [id]);

  useEffect(() => {
    if (selectedDates[0] && selectedDates[1] && listing) {
      const days =
        (selectedDates[1].getTime() - selectedDates[0].getTime()) /
        (1000 * 3600 * 24);
      setTotalPrice(days * listing.price);
    }
    console.log('Selected Dates:', selectedDates);
  }, [selectedDates, listing]);

  // Fonction pour gérer la réservation
  const handleBooking = async () => {
    if (!selectedDates[0] || !selectedDates[1]) {
      alert('Veuillez sélectionner des dates pour votre réservation.');
      return;
    }

    setBookingLoading(true);
    setBookingError(null);

    try {
      const bookingData = {
        listingId: listing!.id,
        startDate: selectedDates[0],
        endDate: selectedDates[1],
        status: 'pending' as BookingStatus,
      };

      console.log('Données de la réservation:', bookingData);

      await BookingService.createBooking(bookingData);

      // Afficher un message de succès ou rediriger l'utilisateur
      alert('Votre réservation a été créée avec succès !');
    } catch (error: any) {
      console.error('Erreur lors de la création de la réservation :', error);
      setBookingError(
        error.response?.data?.message ||
          'Une erreur est survenue lors de la réservation.'
      );
    } finally {
      setBookingLoading(false);
    }
  };

  if (isLoading) {
    return <div className="text-center text-lg mt-20">Chargement...</div>;
  }

  if (error) {
    return <div className="text-center text-lg mt-20">{error}</div>;
  }

  if (!listing) {
    return (
      <div className="text-center text-lg mt-20">Aucune annonce trouvée.</div>
    );
  }

  // Préparer les images
  const images = listing.images.map((img) => img.url);
  const mainImage = images[0];
  const otherImages = images.slice(1, 5); // Afficher jusqu'à 4 autres images

  const openModal = (image: string) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  const handleDateChange = (dates: [Date | null, Date | null]) => {
    console.log('Dates sélectionnées:', dates);
    setSelectedDates(dates);
    if (dates[0] && dates[1] && listing) {
      const days =
        (dates[1].getTime() - dates[0].getTime()) / (1000 * 3600 * 24);
      const pricePerNight = listing.price;
      console.log('Nombre de jours:', days);
      console.log('Prix par nuit:', pricePerNight);
      setTotalPrice(days * pricePerNight);
    }
  };

  return (
    <main className="flex flex-col items-center bg-gray-50 text-gray-800">
      {/* Espace pour le header */}
      <div className="h-20"></div>

      {/* Titre de l'annonce */}
      <h1 className="text-3xl font-semibold mb-4">{listing.title}</h1>

      {/* Galerie d'images style Airbnb */}
      <section className="w-full max-w-5xl mb-8 px-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="md:w-1/2">
            <img
              src={mainImage}
              alt={listing.title}
              className="w-full h-full object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform"
              onClick={() => openModal(mainImage)}
            />
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-2">
            {otherImages.map((img, index) => (
              <div
                key={index}
                className="w-full h-24 overflow-hidden rounded-lg cursor-pointer hover:scale-105 transition-transform"
                onClick={() => openModal(img)}
              >
                <img
                  src={img}
                  alt={`Image ${index + 2}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {images.length > 5 && (
              <button
                className="mt-2 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                onClick={() => openModal(mainImage)}
              >
                Afficher toutes les images
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Modal pour afficher les images */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        className={styles.modal}
        overlayClassName={styles.overlay}
      >
        <button onClick={closeModal} className={styles.closeButton}>
          ×
        </button>
        <div className={styles.carouselContainer}>
          <Carousel
            showThumbs={false}
            selectedItem={images.indexOf(selectedImage!)}
            showStatus={false}
            infiniteLoop
            useKeyboardArrows
            dynamicHeight={false}
          >
            {images.map((img, index) => (
              <div key={index}>
                <img
                  src={img}
                  alt={`Image ${index + 1}`}
                  className={styles.carouselImage}
                />
              </div>
            ))}
          </Carousel>
        </div>
      </Modal>

      {/* Informations principales */}
      <section className="w-full max-w-5xl px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Description</h2>
          <p>{listing.description}</p>
        </div>

        {/* Carte de réservation */}
        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col gap-4">
          <div className="text-2xl font-bold">
            <span className="text-green-600">{listing.formatPrice()}</span> / nuit
          </div>

          <AvailabilityCalendar
            availabilities={listing.availabilities}
            onChange={handleDateChange}
          />

          {/* Sélecteur de voyageurs */}
          <div className="relative">
            <div
              className="flex items-center justify-between bg-gray-100 p-3 rounded cursor-pointer"
              onClick={() => setShowGuestDropdown(!showGuestDropdown)}
            >
              <span>{adults + children + babies} voyageurs</span>
              <ChevronDown />
            </div>
            {showGuestDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-10">
                <div className="flex justify-between items-center p-3 hover:bg-gray-50">
                  <span>Adultes</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="bg-gray-200 p-1 rounded"
                    >
                      <Minus />
                    </button>
                    <span>{adults}</span>
                    <button
                      onClick={() => setAdults(adults + 1)}
                      className="bg-gray-200 p-1 rounded"
                    >
                      <Plus />
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 hover:bg-gray-50">
                  <span>Enfants</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      className="bg-gray-200 p-1 rounded"
                    >
                      <Minus />
                    </button>
                    <span>{children}</span>
                    <button
                      onClick={() => setChildren(children + 1)}
                      className="bg-gray-200 p-1 rounded"
                    >
                      <Plus />
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 hover:bg-gray-50">
                  <span>Bébés</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setBabies(Math.max(0, babies - 1))}
                      className="bg-gray-200 p-1 rounded"
                    >
                      <Minus />
                    </button>
                    <span>{babies}</span>
                    <button
                      onClick={() => setBabies(babies + 1)}
                      className="bg-gray-200 p-1 rounded"
                    >
                      <Plus />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bouton Réserver */}
          <button
            className="bg-red-500 text-white py-2 rounded hover:bg-red-600"
            onClick={handleBooking}
            disabled={bookingLoading}
          >
            {bookingLoading ? 'Réservation en cours...' : 'Réserver'}
          </button>

          {/* Afficher l'erreur s'il y a lieu */}
          {bookingError && (
            <div className="text-red-500 mt-2">
              {bookingError}
            </div>
          )}

          {/* Détail du prix total */}
          <div className="flex justify-between mt-4 text-lg font-semibold">
            <span>Total :</span>
            <span>{totalPrice.toFixed(2)} €</span>
          </div>
        </div>
      </section>

      {/* Avis */}
      <section className="w-full max-w-5xl bg-white shadow-lg rounded-lg p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4">Avis</h2>
        <p>Aucun avis n'a été publié pour ce logement.</p>
      </section>
    </main>
  );
};

export default PublicListingsDetails;