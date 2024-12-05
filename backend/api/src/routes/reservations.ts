import express from 'express';
import {

getReservations,
getReservationById,
createReservation,
updateReservation,
deleteReservation,
searchReservations,
getMyReservations,
} from '../controllers/reservationController';

const router = express.Router();

// Define routes for reservations
router.get('/', getReservations); // Route to get all reservations
router.get('/mesReservations', getMyReservations); // Route to get all reservations of a user
router.get('/search', searchReservations); // Route to search reservations
router.get('/:id', getReservationById); // Route to get a reservation by ID
router.post('/', createReservation); // Route to create a new reservation
router.put('/:id', updateReservation); // Route to update a reservation
router.delete('/:id', deleteReservation); // Route to delete a reservation

module.exports = router;
