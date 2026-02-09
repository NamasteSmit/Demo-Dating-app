import { router } from "expo-router";
import { ArrowLeft, Check, Crown, Star, Zap } from "lucide-react-native";
import { MotiView } from "moti";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
interface SubscriptionScreenProps {
  onBack: () => void;
}

const tiers = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    icon: Star,
    color: "gray",
    features: [
      "Basic matching",
      "Limited likes per day",
      "Standard filters",
      "Chat with matches",
    ],
    unavailable: [
      "Advanced filters",
      "Unlimited likes",
      "See who liked you",
      "Incognito browsing",
      "Priority support",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    price: "$9.99",
    period: "month",
    icon: Zap,
    color: "purple",
    popular: true,
    features: [
      "Everything in Free",
      "Unlimited likes",
      "Advanced filters",
      "See who liked you",
      "Rewind last swipe",
    ],
    unavailable: [
      "Incognito browsing",
      "Priority support",
      "Read receipts",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "$19.99",
    period: "month",
    icon: Crown,
    color: "yellow",
    features: [
      "Everything in Plus",
      "Incognito browsing",
      "Priority support",
      "Read receipts",
      "Boost profile monthly",
      "Custom location",
      "Ad-free experience",
    ],
    unavailable: [],
  },
];

export default function SubscriptionScreen({ onBack }: SubscriptionScreenProps) {
  const [selectedTier, setSelectedTier] = useState("plus");

  const handleSubscribe = () => {
    const tier = tiers.find((t) => t.id === selectedTier);
    if (tier?.id === "free") {
      Alert.alert("Info", "You're already on the Free plan");
    } else {
      Alert.alert("Success", `Subscribed to ${tier?.name}! (Demo only)`);
      onBack();
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}  onPress={() => router.back()}>
          <ArrowLeft color="#333" size={20} />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
      >
        {/* Title */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 400 }}
          style={styles.titleContainer}
        >
          <Text style={styles.title}>Go further with HelloQ</Text>
          <Text style={styles.subtitle}>Choose the plan that's right for you</Text>
        </MotiView>

        {/* Tiers */}
        {tiers.map((tier) => {
          const Icon = tier.icon;
          const isSelected = selectedTier === tier.id;

          return (
            <MotiView
              key={tier.id}
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: 150 }}
              style={[
                styles.tierCard,
                isSelected
                  ? { borderColor: "#7C3AED", shadowOpacity: 0.15 }
                  : { borderColor: "#E5E7EB" },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSelectedTier(tier.id)}
              >
                <View style={styles.tierHeader}>
                  <View style={styles.tierLeft}>
                    <View
                      style={[
                        styles.iconContainer,
                        tier.color === "purple"
                          ? { backgroundColor: "#E9D5FF" }
                          : tier.color === "yellow"
                          ? { backgroundColor: "#FEF9C3" }
                          : { backgroundColor: "#F3F4F6" },
                      ]}
                    >
                      <Icon
                        size={24}
                        color={
                          tier.color === "purple"
                            ? "#7C3AED"
                            : tier.color === "yellow"
                            ? "#EAB308"
                            : "#4B5563"
                        }
                      />
                    </View>

                    <View>
                      <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <Text style={styles.tierName}>{tier.name}</Text>
                        {tier.popular && (
                          <View style={styles.popularBadge}>
                            <Text style={styles.popularText}>Most Popular</Text>
                          </View>
                        )}
                      </View>
                      <Text style={styles.price}>
                        <Text style={styles.priceMain}>{tier.price}</Text>
                        <Text style={styles.priceSub}>/{tier.period}</Text>
                      </Text>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.radioCircle,
                      isSelected
                        ? { backgroundColor: "#7C3AED", borderColor: "#7C3AED" }
                        : { borderColor: "#D1D5DB" },
                    ]}
                  >
                    {isSelected && <Check color="#fff" size={14} />}
                  </View>
                </View>

                {/* Features */}
                <View style={{ marginTop: 8 }}>
                  {tier.features.map((feature, index) => (
                    <View key={index} style={styles.featureRow}>
                      <Check color="#22C55E" size={16} />
                      <Text style={styles.featureText}>{feature}</Text>
                    </View>
                  ))}

                  {tier.unavailable.map((feature, index) => (
                    <View key={index} style={styles.featureRowDisabled}>
                      <Text style={styles.featureTextDisabled}>
                        {feature}
                      </Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            </MotiView>
          );
        })}

        {/* Subscribe Button */}
        <TouchableOpacity
          style={styles.subscribeButton}
          onPress={handleSubscribe}
        >
          <Text style={styles.subscribeText}>
            {selectedTier === "free" ? "Current Plan" : "Subscribe Now"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Auto-renews. Cancel anytime. By subscribing, you agree to our Terms of
          Service.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF5FF",
  },
  header: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
    padding: 12,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  backText: {
    marginLeft: 6,
    color: "#374151",
    fontSize: 16,
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
  },
  subtitle: {
    color: "#6B7280",
  },
  tierCard: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    shadowOpacity: 0.05,
  },
  tierHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  tierLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconContainer: {
    padding: 10,
    borderRadius: 999,
  },
  tierName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  popularBadge: {
    backgroundColor: "#7C3AED",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 6,
  },
  popularText: {
    color: "white",
    fontSize: 10,
    fontWeight: "500",
  },
  price: {
    color: "#6B7280",
  },
  priceMain: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  priceSub: {
    fontSize: 12,
    color: "#6B7280",
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginVertical: 2,
  },
  featureText: {
    color: "#374151",
    fontSize: 14,
  },
  featureRowDisabled: {
    flexDirection: "row",
    alignItems: "center",
    opacity: 0.5,
    marginVertical: 2,
  },
  featureTextDisabled: {
    color: "#9CA3AF",
    fontSize: 14,
    textDecorationLine: "line-through",
  },
  subscribeButton: {
    backgroundColor: "#7C3AED",
    borderRadius: 12,
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
  subscribeText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  footerText: {
    color: "#6B7280",
    fontSize: 12,
    textAlign: "center",
    marginTop: 8,
  },
});
