// app/onboarding/SafetyCenterScreen.tsx
import NavBottom from "@/components/ui/bottomNav";
import {
  AlertCircle,
  Book,
  EyeOff,
  MapPin,
  Phone,
  Shield,
} from "lucide-react-native";
import { MotiView } from "moti";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import GuidelinesModal from "../modal/GuidelinesModal"; // 👈 Import modal
export default function SafetyCenterScreen() {
  const [isGuidelinesOpen, setIsGuidelinesOpen] = useState(false); // 👈 Modal state

  const safetyResources = [
    {
      title: "Quick Hide",
      description: "Instantly minimize the app if you need privacy",
      icon: EyeOff,
      action: "App Minimized",
    },
    {
      title: "Community Guidelines",
      description: "Review our community standards and expectations",
      icon: Book,
      action: "guidelines",
    },
    {
      title: "Report Someone",
      description: "Report inappropriate behavior or content",
      icon: AlertCircle,
      action: "Select a profile to report from their chat menu",
    },
    {
      title: "Local Resources",
      description: "LGBTQ+ support services in your area",
      icon: MapPin,
      action: "Resources feature coming soon",
    },
  ];

  const helplines = [
    {
      name: "The Trevor Project",
      number: "1-866-488-7386",
      description: "24/7 crisis support for LGBTQ+ youth",
    },
    {
      name: "Trans Lifeline",
      number: "1-877-565-8860",
      description: "Peer support for transgender community",
    },
    {
      name: "LGBT National Hotline",
      number: "1-888-843-4564",
      description: "Confidential peer support",
    },
  ];

  const handleQuickHide = () => {
    Alert.alert("App minimized", "This would minimize to home screen.");
  };

  const handleAction = (action: string) => {
    switch (action) {
      case "quick-hide":
        handleQuickHide();
        break;
      case "guidelines":
        setIsGuidelinesOpen(true); // 👈 Open modal
        break;
      case "report-guide":
        Alert.alert("Info", "Select a profile to report from their chat menu.");
        break;
      case "resources":
        Alert.alert("Coming soon", "Resources feature coming soon.");
        break;
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
        >
          <Shield color="#fff" size={48} style={{ marginBottom: 12 }} />
          <Text style={styles.headerTitle}>Safety Center</Text>
          <Text style={styles.headerSubtitle}>
            Your safety is our priority. Access tools and resources here.
          </Text>
        </MotiView>
      </View>

      <View style={styles.content}>
        {/* Safety Tools */}
        <Text style={styles.sectionTitle}>Safety Tools</Text>
        {safetyResources.map((resource) => {
          const Icon = resource.icon;
          return (
            <TouchableOpacity
      key={resource.title}
      style={styles.resourceCard}
      onPress={() => {
        if (resource.action === "guidelines") {
          setIsGuidelinesOpen(true);
        } else {
          if (Platform.OS === "web") {
            window.alert(`${resource.title}: ${resource.description}`);
          } else {
            Alert.alert(resource.title, resource.description);
          }
        }
      }}
    >
      <View style={styles.iconContainer}>
        <Icon color="#9333ea" size={24} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.resourceTitle}>{resource.title}</Text>
        <Text style={styles.resourceDescription}>{resource.description}</Text>
      </View>
    </TouchableOpacity>
          );
        })}

        {/* Safety Tips */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Safety Tips</Text>
        <View style={styles.tipsCard}>
          {[
            {
              title: "Meet in public first",
              desc: "Always choose public places for first meetings",
            },
            {
              title: "Tell a friend",
              desc: "Share your plans and location with someone you trust",
            },
            {
              title: "Trust your instincts",
              desc: "If something feels off, it's okay to leave or unmatch",
            },
            {
              title: "Keep conversations on app",
              desc: "Don't share personal contact info too quickly",
            },
          ].map((tip, index) => (
            <View key={index} style={styles.tipRow}>
              <View style={styles.tipNumber}>
                <Text style={{ color: "#9333ea", fontWeight: "600" }}>
                  {index + 1}
                </Text>
              </View>
              <View>
                <Text style={styles.tipTitle}>{tip.title}</Text>
                <Text style={styles.tipDescription}>{tip.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Crisis Support */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>
          Crisis Support
        </Text>
        <View style={styles.supportCard}>
          {helplines.map((h) => (
            <View key={h.number} style={{ marginBottom: 16 }}>
              <View style={styles.helplineHeader}>
                <Text style={styles.helplineTitle}>{h.name}</Text>
                <TouchableOpacity
                  style={styles.callButton}
                  onPress={() => {
                        if (Platform.OS === "web") {
                            window.alert(`Calling ${h.number}`);
                        } else {
                            setTimeout(() => Alert.alert("Calling", h.number), 100);
                        }
                        }}
                >
                  <Phone size={16} color="#9333ea" style={{ marginRight: 4 }} />
                  <Text style={styles.callText}>Call</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.helplineDesc}>{h.description}</Text>
              <Text style={styles.helplineNumber}>{h.number}</Text>
            </View>
          ))}
        </View>

        {/* Emergency Section */}
        <View style={styles.emergencyBox}>
          <Text style={styles.emergencyTitle}>In an emergency</Text>
          <Text style={styles.emergencyText}>
            If you're in immediate danger, call emergency services
          </Text>
          <TouchableOpacity
            style={styles.emergencyButton}
            onPress={() =>
              Alert.alert("Emergency", "Calling local emergency services...")
            }
          >
            <Phone color="#fff" size={16} style={{ marginRight: 6 }} />
            <Text style={styles.emergencyButtonText}>
              Call Emergency Services
            </Text>
          </TouchableOpacity>
        </View>
      </View>

 <View style={styles.navContainer}>
            <NavBottom />
          </View>
      

      {/* 👇 Add Modal */}
      <GuidelinesModal
        isOpen={isGuidelinesOpen}
        onClose={() => setIsGuidelinesOpen(false)}
      />
    </ScrollView>

   
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  header: {
    backgroundColor: "#9333ea",
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  headerTitle: { color: "#fff", fontSize: 26, fontWeight: "700", marginBottom: 4 },
  headerSubtitle: { color: "#e9d5ff", fontSize: 14 },
  content: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#111827", marginBottom: 12 },
  resourceCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    alignItems: "flex-start",
    elevation: 1,
  },
  iconContainer: {
    backgroundColor: "#f3e8ff",
    padding: 10,
    borderRadius: 8,
    marginRight: 12,
  },
  resourceTitle: { fontSize: 16, fontWeight: "600", color: "#111827" },
  resourceDescription: { fontSize: 13, color: "#6b7280" },
  tipsCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
  },
  tipRow: { flexDirection: "row", marginBottom: 12, alignItems: "flex-start" },
  tipNumber: {
    backgroundColor: "#f3e8ff",
    borderRadius: 9999,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  tipTitle: { fontSize: 15, fontWeight: "600", color: "#111827" },
  tipDescription: { fontSize: 13, color: "#6b7280" },
  supportCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
  },
  helplineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  helplineTitle: { fontSize: 15, fontWeight: "600", color: "#111827" },
  callButton: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#9333ea",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  callText: { color: "#9333ea", fontSize: 13 },
  helplineDesc: { fontSize: 13, color: "#6b7280", marginTop: 4 },
  helplineNumber: { fontSize: 13, color: "#9333ea" },
  emergencyBox: {
    backgroundColor: "#fee2e2",
    borderWidth: 2,
    borderColor: "#fecaca",
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  emergencyTitle: { color: "#b91c1c", fontSize: 16, fontWeight: "700" },
  emergencyText: { color: "#7f1d1d", fontSize: 13, marginVertical: 8 },
  emergencyButton: {
    flexDirection: "row",
    backgroundColor: "#dc2626",
    borderRadius: 8,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  emergencyButtonText: { color: "#fff", fontWeight: "600", fontSize: 14 },
   navContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff", // match your app background
    elevation: 10, // Android shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
