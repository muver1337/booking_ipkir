export interface Database {
    bookings: {
        id: number;
        event_id: number;
        user_id: string;
        created_at: Date;
    };
    events: {
        id: number;
        name: string;
        total_seats: number;
    };
}