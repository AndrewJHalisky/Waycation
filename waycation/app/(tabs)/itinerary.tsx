import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { requestCalendarPermissions, addEventToCalendar } from './CalendarService';

export default function AddSelectScreen() {
    const [title, setTitle] = useState("")
    const [startDate, setStartDate] = useState("")
    const [endDate, setEndDate] = useState("")

}

async function addToCalendar() {
    try calendarEvents.saveEvent()
}