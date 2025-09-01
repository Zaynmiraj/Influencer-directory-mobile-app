import { Api, useAuth } from "@/context/AuthContext";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Button, Modal, Snackbar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

const influencers = () => {
  const { token } = useAuth();
  const [influencers, setInfluencers] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1); // For pagination
  const [searchQuery, setSearchQuery] = useState(""); // For search query
  const [filters, setFilters] = useState({
    name: "",
    platform: "",
    country: "",
    minFollowers: "",
    category: "",
  });
  const [filterModalVisible, setFilterModalVisible] = useState(false); // For modal visibility

  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  // Fetch influencers from the mock API
  const fetchInfluencers = async () => {
    setLoading(true);
    try {
      const response = await Api.get(`/influencer`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          page: page,
          pageSize: 10,
          ...filters, // Include filters
          q: searchQuery, // Add search query to the request
        },
      });
      setInfluencers((prevData: any) => [...prevData, ...response.data]);
    } catch (error) {
      console.log(error);
      setSnackbarMessage("Error fetching influencers");
      setSnackbarVisible(true);
    } finally {
      setLoading(false);
    }
  };

  // Handle Pull to Refresh
  const onRefresh = () => {
    setRefreshing(true);
    setPage(1); // Reset to the first page
    setInfluencers([]);
    fetchInfluencers().finally(() => setRefreshing(false));
  };

  // Load more influencers when the user reaches the end of the list
  const loadMore = () => {
    if (loading) return;
    setPage((prevPage) => prevPage + 1);
  };

  // Debounced Search Function
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchInfluencers();
    }, 300); // 300ms debounce
    return () => clearTimeout(timeoutId);
  }, [searchQuery, filters]);

  // Handle Filter Changes
  const handleFilterChange = (filterName: string, value: string) => {
    setFilters({ ...filters, [filterName]: value });
    setPage(1); // Reset to the first page when filters change
    setInfluencers([]);
  };

  // Update the search query and trigger the filter logic
  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
    setPage(1); // Reset to the first page when search changes
    setInfluencers([]);
  };

  useEffect(() => {
    fetchInfluencers();
  }, [page, filters]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={35} color="#000000" />
          </TouchableOpacity>
          <Text style={styles.heading}>Influencers</Text>
          {/* Filter Button */}
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setFilterModalVisible(true)}
          >
            <MaterialCommunityIcons name="filter" size={30} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <TextInput
          placeholder="Search Influencers"
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={handleSearchChange} // Use this function for search
        />

        <FlatList
          data={influencers}
          keyExtractor={(item) => Math.random().toString()}
          renderItem={({ item }: any) => (
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: "/component/influencerDetails",
                  params: { id: item?.id },
                })
              }
              style={styles.influencerCard}
            >
              <MaterialCommunityIcons
                name="account-circle"
                size={50}
                color="#4CAF50"
                style={styles.influencerIcon}
              />
              <View style={styles.influencerDetails}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.platform}>{item.platform}</Text>
                <Text style={styles.followers}>{item.followers} Followers</Text>
                <Text style={styles.engagementRate}>
                  {item.engagementRate} Engagement
                </Text>
              </View>
            </TouchableOpacity>
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          onEndReached={loadMore}
          onEndReachedThreshold={0.1} // Trigger load more when 10% is left to the bottom
          ListFooterComponent={
            loading ? <Text style={styles.loadingText}>Loading...</Text> : null
          }
        />
      </View>

      {/* Snackbar for Error Message */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={Snackbar.DURATION_SHORT}
      >
        {snackbarMessage}
      </Snackbar>

      {/* Filter Modal */}
      <Modal
        visible={filterModalVisible}
        onDismiss={() => setFilterModalVisible(false)}
        contentContainerStyle={styles.modalContent}
      >
        <Text style={styles.modalTitle}>Filters</Text>
        {/* Filter Inputs */}
        <TextInput
          placeholder="Platform"
          style={styles.modalInput}
          value={filters.platform}
          onChangeText={(value) => handleFilterChange("platform", value)}
        />
        <TextInput
          placeholder="Country"
          style={styles.modalInput}
          value={filters.country}
          onChangeText={(value) => handleFilterChange("country", value)}
        />
        <TextInput
          placeholder="Min Followers"
          style={styles.modalInput}
          keyboardType="numeric"
          value={filters.minFollowers}
          onChangeText={(value) => handleFilterChange("minFollowers", value)}
        />
        <TextInput
          placeholder="Category"
          style={styles.modalInput}
          value={filters.category}
          onChangeText={(value) => handleFilterChange("category", value)}
        />
        <Button
          mode="contained"
          onPress={() => setFilterModalVisible(false)}
          style={styles.modalButton}
        >
          Apply Filters
        </Button>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    padding: 20,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    justifyContent: "space-between",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  filterButton: {
    padding: 10,
  },
  searchInput: {
    marginBottom: 20,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 5,
  },
  influencerCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
    alignItems: "center",
  },
  influencerIcon: {
    marginRight: 15,
  },
  influencerDetails: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  platform: {
    fontSize: 14,
    color: "#777",
    marginVertical: 5,
  },
  followers: {
    fontSize: 14,
    color: "#4CAF50",
  },
  engagementRate: {
    fontSize: 14,
    color: "#FF9800",
  },
  loadingText: {
    textAlign: "center",
    padding: 20,
    color: "#999",
  },
  modalContent: {
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalInput: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#f7f7f7",
    borderRadius: 5,
  },
  modalButton: {
    marginTop: 10,
  },
});

export default influencers;
