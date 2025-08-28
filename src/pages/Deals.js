import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaSearch, FaPen, FaEye } from "react-icons/fa";
import styles from "../components/deals/styles/DealsList.module.css";
import CreateDeal from "../components/deals/create";
import DealDetails from "../components/deals/DealDetails";
import EditDeal from "../components/deals/EditDeal";
import { formatDate, isSameDate, getTodayDate } from "../utils/dateUtils";
 
// API Service Functions
const fetchDeals = async () => {
  const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/deals/`);
  return response.data;
};

const fetchDealById = async (id) => {
  const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/deals/${id}`);
  return response.data;
};

const createDeal = async (dealData) => {
  const response = await axios.post(`${process.env.REACT_APP_API_URL}/api/deals/`, dealData);
  return response.data;
};

const updateDeal = async (id, dealData) => {
  const response = await axios.put(`${process.env.REACT_APP_API_URL}/api/deals/${id}`, dealData);
  return response.data;
};

export const Deals = () => {
  const [dealsData, setDealsData] = useState([]);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateDrawer, setShowCreateDrawer] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({ closeDate: "", createdDate: "" });
  const [ownerFilter, setOwnerFilter] = useState("");
  const [stageFilter, setStageFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleCreateOpen = () => setShowCreateDrawer(true);
  const handleCreateClose = () => setShowCreateDrawer(false);
  const handleDealClick = (deal) => setSelectedDeal(deal);
  const handleBackToList = () => setSelectedDeal(null);

  const handleEditClick = async (deal, e) => {
    e.stopPropagation();
    try {
      setIsLoading(true);
      const fullDeal = await fetchDealById(deal._id);
      setEditingDeal({
        ...fullDeal,
        closeDate: fullDeal.closingDate,
      });
      setIsEditModalOpen(true);
    } catch (err) {
      console.error("Failed to fetch deal details:", err);
      setError("Failed to load deal details. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch deals on component mount
  useEffect(() => {
    const loadDeals = async () => {
      try {
        setIsLoading(true);
        const data = await fetchDeals();
        setDealsData(data);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch deals:", err);
        setError("Failed to load deals. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    loadDeals();
  }, []);

  const handleUpdateDeal = async (updatedDeal) => {
    try {
      setIsLoading(true);
      const data = await updateDeal(editingDeal._id, {
        ...updatedDeal,
        amount: parseFloat(updatedDeal.amount) || 0,
        closingDate: updatedDeal.closeDate || getTodayDate(),
      });

      setDealsData(
        dealsData.map((deal) => (deal._id === data._id ? data : deal))
      );
      setIsEditModalOpen(false);
      setEditingDeal(null);
    } catch (err) {
      console.error("Failed to update deal:", err);
      setError("Failed to update deal. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateDeal = async (newDealData) => {
    try {
      setIsLoading(true);
      const dealData = {
        name: newDealData.name,
        stage: newDealData.stage || "Presentation Scheduled",
        amount: parseFloat(newDealData.amount) || 0,
        closingDate: newDealData.closeDate || getTodayDate(),
        owner: newDealData.owner,
        status: "Open",
        source: "Web",
        type: "New Business",
      };

      const data = await createDeal(dealData);
      setDealsData([data, ...dealsData]);
      setShowCreateDrawer(false);
      setCurrentPage(1);
      setFilters({ closeDate: "", createdDate: "" });
      setOwnerFilter("");
      setStageFilter("");
      setSearchTerm("");
    } catch (err) {
      console.error("Failed to create deal:", err);
      setError("Failed to create deal. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const viewDetail = async (deal) => {
    try {
      setIsLoading(true);
      const fullDeal = await fetchDealById(deal._id);
      setSelectedDeal(fullDeal);
    } catch (err) {
      console.error("Failed to fetch deal details:", err);
      setError("Failed to load deal details. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(parseFloat(amount || 0));
  };

  const filteredDeals = dealsData.filter((deal) => {
    const searchLower = searchTerm.toLowerCase().trim();
    const textMatch =
      searchLower === "" ||
      (deal.name && deal.name.toLowerCase().includes(searchLower)) ||
      (deal.owner && deal.owner.toLowerCase().includes(searchLower));

    const closeDateMatch =
      !filters.closeDate ||
      (deal.closingDate &&
        isSameDate(deal.closingDate, filters.closeDate));

    const createdDateMatch =
      !filters.createdDate ||
      (deal.createdAt && isSameDate(deal.createdAt, filters.createdDate));

    const ownerMatch = !ownerFilter || deal.owner === ownerFilter;
    const stageMatch = !stageFilter || deal.stage === stageFilter;

    return (
      textMatch && closeDateMatch && createdDateMatch && ownerMatch && stageMatch
    );
  });

  const dealsPerPage = 5;
  const totalPages = Math.ceil(filteredDeals.length / dealsPerPage);
  const paginatedDeals = filteredDeals.slice(
    (currentPage - 1) * dealsPerPage,
    currentPage * dealsPerPage
  );

  const uniqueOwners = [...new Set(dealsData.map((deal) => deal.owner))];
  const uniqueStages = [...new Set(dealsData.map((deal) => deal.stage))];

  if (isLoading) {
    return (
      <div className={styles.container}>
        <main className={styles.main}>
          <div className={styles.loading}>Loading...</div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <main className={styles.main}>
          <div className={styles.error}>{error}</div>
        </main>
      </div>
    );
  }

  if (selectedDeal) {
    return (
      <div className={styles.container}>
        <main className={styles.main}>
          <DealDetails deal={selectedDeal} onBack={handleBackToList} />
        </main>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <div className={styles.actions}>
          <h1 className={styles.title}>Deals</h1>
          <div className={styles.actionButtons}>
            <button className={styles.importBtn}>Import</button>
            <button
              className={styles.createBtn}
              onClick={handleCreateOpen}
            >
              Create
            </button>
          </div>
        </div>

        <div className={styles.navbar}>
          <div className={styles.searchWrapper}>
            <FaSearch className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search deals, owner..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <div className={styles.pagination}>
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.max(prev - 1, 1))
              }
              disabled={currentPage === 1}
            >
              ← Previous
            </button>
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                className={currentPage === idx + 1 ? styles.activePage : ""}
                onClick={() => setCurrentPage(idx + 1)}
              >
                {idx + 1}
              </button>
            ))}
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
            >
              Next →
            </button>
          </div>
        </div>

        <section className={styles.tableSection}>
          <header className={styles.filtersHeader}>
            <div className={styles.filters}>
              <div className={styles.selectWrapper}>
                <select
                  value={ownerFilter}
                  onChange={(e) => {
                    setOwnerFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="">Deal Owner</option>
                  {uniqueOwners.map((owner) => (
                    <option key={owner} value={owner}>
                      {owner}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.selectWrapper}>
                <select
                  value={stageFilter}
                  onChange={(e) => {
                    setStageFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="">Deal Stage</option>
                  {uniqueStages.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.dateFilterGroup}>
                <div className={styles.dateFilter}>
                  <input
                    type="date"
                    value={filters.closeDate}
                    onChange={(e) => {
                      setFilters((prev) => ({
                        ...prev,
                        closeDate: e.target.value,
                      }));
                      setCurrentPage(1);
                    }}
                    min={getTodayDate()}
                    className={styles.datePickerInput}
                  />
                </div>
                <div className={styles.dateFilter}>
                  <input
                    type="date"
                    value={filters.createdDate}
                    onChange={(e) => {
                      setFilters((prev) => ({
                        ...prev,
                        createdDate: e.target.value,
                      }));
                      setCurrentPage(1);
                    }}
                    max={getTodayDate()}
                    className={styles.datePickerInput}
                  />
                </div>
              </div>
            </div>
          </header>

          <table className={styles.table}>
            <thead>
              <tr>
                <th>
                  <input type="checkbox" />
                </th>
                <th>DEAL NAME</th>
                <th>DEAL STAGE</th>
                <th>CLOSE DATE</th>
                <th>DEAL OWNER</th>
                <th>AMOUNT</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {paginatedDeals.map((deal) => (
                <tr
                  key={deal._id}
                  onClick={() => handleDealClick(deal)}
                  style={{ cursor: "pointer" }}
                >
                  <td onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" />
                  </td>
                  <td>{deal.name}</td>
                  <td>{deal.stage}</td>
                  <td>{formatDate(deal.closingDate)}</td>
                  <td>{deal.owner}</td>
                  <td>{formatCurrency(deal.amount)}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={(e) => handleEditClick(deal, e)}
                        title="Edit"
                        disabled={isLoading}
                      >
                        <FaPen />
                      </button>
                      <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={() => viewDetail(deal)}
                        title="View"
                        disabled={isLoading}
                      >
                        <FaEye />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>

      <CreateDeal
        isOpen={showCreateDrawer}
        onClose={handleCreateClose}
        onSave={handleCreateDeal}
      />
      <EditDeal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingDeal(null);
        }}
        onSave={handleUpdateDeal}
        deal={editingDeal}
      />
    </div>
  );
};
