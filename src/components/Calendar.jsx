    import React, { useState } from 'react';
    import Calendar from 'react-calendar';
    import 'react-calendar/dist/Calendar.css'; // Import default styles

        function MyCalendarComponent() {
      const [date, setDate] = useState(new Date()); // Initialize with current date

      return (
        <div>
          <h1>My Calendar</h1>
          <Calendar
            onChange={setDate} // Function to call when date changes
            value={date}      // The currently selected date
          />
          <p>Selected Date: {date.toDateString()}</p>
        </div>
      );
    }

    export default MyCalendarComponent;