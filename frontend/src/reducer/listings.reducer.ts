import { Listing } from "@/models/listing.model";

export type State = {
    listings: Listing[];
    isLoading: boolean;
    error: string | null;
};

export type Action =
    | { type: "FETCH_START" }
    | { type: "FETCH_SUCCESS"; payload: Listing[] }
    | { type: "FETCH_ERROR"; payload: string };

export const initialState: State = {
    listings: [],
    isLoading: true,
    error: null,
};

export const listingsReducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "FETCH_START":
            return { ...state, isLoading: true, error: null };
        case "FETCH_SUCCESS":
            return { ...state, isLoading: false, listings: action.payload };
        case "FETCH_ERROR":
            return { ...state, isLoading: false, error: action.payload };
        default:
            return state;
    }
};