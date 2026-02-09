// Example Admin Dashboard Component for Selfie Verification
// Location: Frontend/app/admin/verificationDashboard.tsx

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, StyleSheet } from 'react-native';
import api from '@/lib/api';

export default function VerificationDashboard() {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch pending verifications
  useEffect(() => {
    fetchPendingVerifications();
  }, []);

  const fetchPendingVerifications = async () => {
    try {
      const response = await api.get('/admin/pending-verifications');
      if (response.data.success) {
        setPendingUsers(response.data.users);
      }
    } catch (error) {
      console.error('Error fetching pending verifications:', error);
    } finally {
      setLoading(false);
    }
  };

  // Approve selfie
  const approveSelfie = async (userId: string) => {
    try {
      const response = await api.put(`/admin/verify-selfie/${userId}`, {
        approved: true
      });
      if (response.data.success) {
        console.log('✅ Selfie approved');
        fetchPendingVerifications(); // Refresh list
      }
    } catch (error) {
      console.error('Error approving selfie:', error);
    }
  };

  // Reject selfie
  const rejectSelfie = async (userId: string) => {
    try {
      const response = await api.put(`/admin/verify-selfie/${userId}`, {
        approved: false
      });
      if (response.data.success) {
        console.log('❌ Selfie rejected');
        fetchPendingVerifications(); // Refresh list
      }
    } catch (error) {
      console.error('Error rejecting selfie:', error);
    }
  };

  const renderUserCard = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View style={styles.userInfo}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.phone}>{item.phone}</Text>
        <Text style={styles.status}>Status: {item.selfieVerification?.status}</Text>
      </View>

      {item.selfieVerification?.photoUrl && (
        <Image
          source={{ uri: `http://192.168.29.67:4000${item.selfieVerification.photoUrl}` }}
          style={styles.selfieImage}
        />
      )}

      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={() => approveSelfie(item._id)}
          style={[styles.button, styles.approveButton]}
        >
          <Text style={styles.buttonText}>✅ Approve</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => rejectSelfie(item._id)}
          style={[styles.button, styles.rejectButton]}
        >
          <Text style={styles.buttonText}>❌ Reject</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pending Selfie Verifications</Text>
      <Text style={styles.count}>{pendingUsers.length} pending</Text>

      <FlatList
        data={pendingUsers}
        renderItem={renderUserCard}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginTop: 16 },
  count: { fontSize: 14, color: '#666', marginBottom: 16 },
  listContent: { paddingBottom: 20 },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  userInfo: { marginBottom: 12 },
  name: { fontSize: 18, fontWeight: '600', color: '#111' },
  phone: { fontSize: 14, color: '#666', marginTop: 4 },
  status: { fontSize: 13, color: '#7c3aed', marginTop: 4 },
  selfieImage: { width: '100%', height: 300, borderRadius: 8, marginBottom: 12 },
  buttonRow: { flexDirection: 'row', gap: 10 },
  button: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  approveButton: { backgroundColor: '#10b981' },
  rejectButton: { backgroundColor: '#ef4444' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
