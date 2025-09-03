import { createContext, useContext, useEffect, useState } from "react";
import { getAllEvents } from "../utils/fetchEvents";

const globalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [events, setEvents] = useState([]);

  const [filteredEvents, setFilteredEvents] = useState([])

  const [searchText, setSearchText] = useState("")

  const [filters, setFilters] = useState({
    type: "",
    location: "",
    date: ""
  })

  // Pagination logic
  const [currentPage, setCurrentPage] = useState(1)

  const [limit] = useState(5)

  const totalPages = Math.ceil(events?.length / limit)

  let start = (currentPage - 1) * limit

  let end = start + limit

  // filter logic

  useEffect(() => {
    let result = events

    if (filters.type) {
      result = result.filter(evnt => evnt.type === filters.type)
    }
    if (filters.date) {
      result = result.filter(evnt => evnt.date === filters.date)
    }
    if (filters.location) {
      result = result.filter(evnt => evnt.location === filters.location)
    }
    if (searchText) {
      result = result.filter((evnt => evnt?.title.toLowerCase().includes(searchText.toLowerCase())))
    }

    setFilteredEvents(result)

  }, [events, filters, searchText])

  // clear filter function

  const clearFilter = () => {
    setFilteredEvents(events)
    setFilters({ type: "", location: "", date: "" })
    setSearchText("")
  }

  // fetching all events
  const fetchAllEvents = async () => {
    const events = await getAllEvents()
    setEvents(events)
    setFilteredEvents(events)

  };


  useEffect(() => {
    fetchAllEvents()
  }, [])


  return <globalContext.Provider value={{ events, filteredEvents, start, end, currentPage, setCurrentPage, totalPages, setFilters, clearFilter, filters, fetchAllEvents, searchText, setSearchText }}>{children}</globalContext.Provider>;
};

export const useGlobal = () => useContext(globalContext);
