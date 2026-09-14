'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { StickySubNav } from '@/components/layout/StickySubNav';
import { PropertyHeader } from '@/components/listing/PropertyHeader';
import { PropertyGallery } from '@/components/gallery/PropertyGallery';
import { GuestFavouriteCard } from '@/components/listing/GuestFavouriteCard';
import { HostSummary } from '@/components/listing/HostSummary';
import { HighlightsList } from '@/components/listing/HighlightsList';
import { TranslationBanner } from '@/components/listing/TranslationBanner';
import { PropertyDescription } from '@/components/listing/PropertyDescription';
import { SleepingArrangements } from '@/components/listing/SleepingArrangements';
import { AmenitiesList } from '@/components/listing/AmenitiesList';
import { CalendarSection } from '@/components/listing/CalendarSection';
import { ReviewsDetail } from '@/components/reviews/ReviewsDetail';
import { LocationSection } from '@/components/listing/LocationSection';
import { MeetYourHost } from '@/components/listing/MeetYourHost';
import { ThingsToKnow } from '@/components/listing/ThingsToKnow';
import { MoreStaysNearby } from '@/components/listing/MoreStaysNearby';
import { PromoBanner } from '@/components/booking/PromoBanner';
import { StickyReservationCard } from '@/components/booking/StickyReservationCard';
import { PhotoTour } from '@/components/tour/PhotoTour';
import { Lightbox } from '@/components/lightbox/Lightbox';
import { mockListingData, mockTourRooms, allTourPhotos } from '@/data/listingData';
import { ModalViewMode } from '@/types/listing';

export default function ListingPage() {
  const [modalMode, setModalMode] = useState<ModalViewMode>('none');
  const [previousModal, setPreviousModal] = useState<ModalViewMode>('none');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [tourInitialTarget, setTourInitialTarget] = useState<string | undefined>(undefined);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const handleOpenTour = (target?: string) => {
    setTourInitialTarget(target);
    setPreviousModal('none');
    setModalMode('tour');
  };

  const handleOpenLightbox = (index: number, fromTour = false) => {
    setActivePhotoIndex(index);
    setPreviousModal(fromTour ? 'tour' : 'none');
    setModalMode('lightbox');
  };

  const handleCloseModal = () => {
    if (modalMode === 'lightbox' && previousModal === 'tour') {
      setModalMode('tour');
    } else {
      setModalMode('none');
      setPreviousModal('none');
    }
  };

  const handlePrevPhoto = () => {
    setActivePhotoIndex((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleNextPhoto = () => {
    setActivePhotoIndex((prev) =>
      prev < allTourPhotos.length - 1 ? prev + 1 : prev
    );
  };

  const handleToggleSave = () => {
    setIsSaved((prev) => !prev);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: mockListingData.marketingTitle,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Listing link copied to clipboard!');
    }
  };

  const handleReserveClick = () => {
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Global Header */}
      <Header />

      {/* Sticky Sub-Navigation (Scroll-spy) */}
      <StickySubNav onReserveClick={handleReserveClick} />

      {/* Main Listing Container */}
      <main className="flex-1 max-w-[1280px] mx-auto w-full px-6">
        <PropertyHeader
          title={mockListingData.marketingTitle}
          isSaved={isSaved}
          onToggleSave={handleToggleSave}
          onShare={handleShare}
        />

        <div id="photos-section" className="scroll-mt-24">
          <PropertyGallery
            photos={mockListingData.photos}
            onOpenTour={handleOpenTour}
          />
        </div>

        {/* 2-Column Listing Content */}
        <div id="overview-section" className="grid grid-cols-12 gap-16 py-8 scroll-mt-24">
          {/* Left Column (~62% width) */}
          <div className="col-span-7 space-y-2">
            {/* Property Subheader */}
            <div className="pb-4">
              <h2 className="text-[22px] font-semibold text-airbnb-dark">
                {mockListingData.propertyType}
              </h2>
              <p className="text-base text-airbnb-dark mt-1">
                {mockListingData.capacity.guests} guests · {mockListingData.capacity.bedrooms} bedroom · {mockListingData.capacity.beds} bed · {mockListingData.capacity.bathrooms} bathroom
              </p>
            </div>

            {/* Guest Favourite Badge Card */}
            <GuestFavouriteCard />

            {/* Host Summary */}
            <HostSummary host={mockListingData.host} />

            {/* Highlights */}
            <HighlightsList highlights={mockListingData.highlights} />

            {/* Translation Banner */}
            <TranslationBanner />

            {/* Description */}
            <PropertyDescription description={mockListingData.description} />

            {/* Where You'll Sleep */}
            <SleepingArrangements
              arrangements={mockListingData.sleepingArrangements}
              onOpenTour={handleOpenTour}
            />

            {/* Amenities */}
            <AmenitiesList
              amenities={mockListingData.amenities}
              onShowAll={handleOpenTour}
            />

            {/* Calendar */}
            <CalendarSection />
          </div>

          {/* Right Column (~38% width) */}
          <div className="col-span-5 relative">
            <div className="sticky top-28 select-none">
              <PromoBanner />
              <StickyReservationCard onReserve={handleReserveClick} />
            </div>
          </div>
        </div>

        {/* Full-width below 2-column: Reviews, Location, Host, Things to Know, More Stays */}
        <ReviewsDetail
          listing={mockListingData}
          onShowAllReviews={handleOpenTour}
        />

        <LocationSection />

        <MeetYourHost host={mockListingData.host} />

        <ThingsToKnow listing={mockListingData} />

        <MoreStaysNearby stays={mockListingData.nearbyStays} />
      </main>

      {/* Photo Tour Full-Screen Modal */}
      <PhotoTour
        rooms={mockTourRooms}
        allPhotos={allTourPhotos}
        isOpen={modalMode === 'tour'}
        initialTarget={tourInitialTarget}
        isSaved={isSaved}
        onClose={() => {
          setModalMode('none');
          setPreviousModal('none');
          setTourInitialTarget(undefined);
        }}
        onSelectPhoto={(idx) => handleOpenLightbox(idx, true)}
        onToggleSave={handleToggleSave}
        onShare={handleShare}
      />

      {/* Single-Photo Lightbox Modal */}
      <Lightbox
        photos={allTourPhotos}
        currentIndex={activePhotoIndex}
        isOpen={modalMode === 'lightbox'}
        onClose={handleCloseModal}
        onOpenTour={() => setModalMode('tour')}
        onPrev={handlePrevPhoto}
        onNext={handleNextPhoto}
      />
    </div>
  );
}
