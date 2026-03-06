import {
  FontAwesome5,
  Ionicons
} from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import * as Updates from "expo-updates";
import { onAuthStateChanged } from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import React, {
  useEffect,
  useRef,
  useState
} from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  Dimensions,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Linking,
  Modal,
  Platform,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { auth, db } from "../firebaseConfig";
import { getYonetimStyles } from "../styles/yonetimStyles";

const { width, height } = Dimensions.get("window");

// --- TİPLER VE SABİTLER ---
type TabType =
  | "users"
  | "pazar"
  | "etkinlik"
  | "duyuru"
  | "firsat"
  | "mesajlar"
  | "analiz"
  | "loglar";

interface FormState {
  title: string;
  desc: string;
  price: string;
  loc: string;
  phone: string;
  link: string;
  discount: string;
  quota: string;
  category: string;
  date?: string;
}

export default function YonetimPlatinum() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const styles = getYonetimStyles(isDark);

  // --- ANIMASYONLAR ---
  const scrollY = useRef(new Animated.Value(0)).current;

  // --- ANA STATE'LER ---
  const [activeTab, setActiveTab] = useState<TabType>("users");
  const [dataList, setDataList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  // --- FORM VE MODAL STATE'LERİ ---
  const [modalVisible, setModalVisible] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isPublished, setIsPublished] = useState(true);
  const [sendNotify, setSendNotify] = useState(false);

  const [form, setForm] = useState<FormState>({
    title: "",
    desc: "",
    price: "",
    loc: "",
    phone: "",
    link: "",
    discount: "%",
    quota: "",
    category: "Genel",
  });

  // --- ANALİZ VE İSTATİSTİK STATE'LERİ ---
  const [stats, setStats] = useState({
    totalUsers: 0,
    verifiedUsers: 0,
    pendingAds: 0,
    activeAds: 0,
    totalEvents: 0,
    feedbacks: 0,
    appVersion: "V5.0.2 Platinum Elite",
    lastSync: new Date().toLocaleTimeString(),
  });

  // --- 🛡️ PATRON KONTROLÜ (KRİTİK) ---
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user?.email === "sokrates.ts0@gmail.com") {
        setCurrentUser(user);
        fetchData();
      } else {
        Alert.alert(
          "Erişim Engellendi",
          "Bu alana girmek için 'Patron' yetkisi gerekir.",
        );
        router.replace("/");
      }
    });
    return () => unsub();
  }, [activeTab]);

  // --- 🔄 VERİ ÇEKME MOTORU ---
  const fetchData = async () => {
    setLoading(true);
    setRefreshing(true);

    let colName = "";
    switch (activeTab) {
      case "users":
        colName = "users";
        break;
      case "pazar":
        colName = "market";
        break;
      case "etkinlik":
        colName = "etkinlikler";
        break;
      case "duyuru":
        colName = "duyurular";
        break;
      case "firsat":
        colName = "firsatlar";
        break;
      case "mesajlar":
        colName = "feedback";
        break;
      case "loglar":
        colName = "system_logs";
        break;
      default:
        colName = "users";
    }

    if (activeTab === "analiz") {
      await calculateStats();
      setLoading(false);
      setRefreshing(false);
      return;
    }

    const q = query(
      collection(db, colName),
      orderBy("createdAt", "desc"),
      limit(100),
    );

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const items = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setDataList(items);
        setLoading(false);
        setRefreshing(false);
      },
      (error) => {
        console.error("Master Sync Error:", error);
        setLoading(false);
        setRefreshing(false);
      },
    );

    return unsubscribe;
  };

  const calculateStats = async () => {
    try {
      const uSnap = await getDocs(collection(db, "users"));
      const mPendingSnap = await getDocs(
        query(collection(db, "market"), where("status", "==", "pending")),
      );
      const mActiveSnap = await getDocs(
        query(collection(db, "market"), where("status", "==", "approved")),
      );
      const eSnap = await getDocs(collection(db, "etkinlikler"));
      const fSnap = await getDocs(collection(db, "feedback"));

      setStats({
        totalUsers: uSnap.size,
        verifiedUsers: uSnap.docs.filter((d) => d.data().isVerified).length,
        pendingAds: mPendingSnap.size,
        activeAds: mActiveSnap.size,
        totalEvents: eSnap.size,
        feedbacks: fSnap.size,
        appVersion: stats.appVersion,
        lastSync: new Date().toLocaleTimeString(),
      });
    } catch (e) {
      console.error("Stats Calculation Error:", e);
    }
  };

  // --- ⚡ AKSİYONLAR ---
  const handleUserAction = (item: any) => {
    Alert.alert(
      "🛡️ Kullanıcı Yetkilendirme",
      `${item.displayName || "İsimsiz"}\n${item.email}`,
      [
        {
          text: item.isAdmin ? "🔴 ADMİN YETKİSİNİ AL" : "🟢 ADMİN YETKİSİ VER",
          onPress: () =>
            updateDoc(doc(db, "users", item.id), { isAdmin: !item.isAdmin }),
        },
        {
          text: item.isVerified ? "🎓 ONAYI KALDIR" : "🎓 OMÜ ONAYI VER",
          onPress: () =>
            updateDoc(doc(db, "users", item.id), {
              isVerified: !item.isVerified,
            }),
        },
        {
          text: "🚫 KULLANICIYI BANLA",
          style: "destructive",
          onPress: () =>
            Alert.alert("Sistem", "Ban sistemi güvenli modda bekletiliyor."),
        },
        { text: "KAPAT", style: "cancel" },
      ],
    );
  };

  const handleMarketAction = (item: any) => {
    Alert.alert("🛒 İlan Denetimi", "Bu ilan için kararınız nedir patron?", [
      {
        text: "YAYINLA ✅",
        onPress: () =>
          updateDoc(doc(db, "market", item.id), { status: "approved" }),
      },
      {
        text: "REDDET/SİL 🗑️",
        style: "destructive",
        onPress: () => deleteDoc(doc(db, "market", item.id)),
      },
      {
        text: "SATICIYA YAZ",
        onPress: () => Linking.openURL(`https://wa.me/90${item.phone}`),
      },
      { text: "İPTAL", style: "cancel" },
    ]);
  };

  const genericDelete = (id: string, col: string) => {
    Alert.alert(
      "KRİTİK UYARI",
      "Bu veriyi sistemden kalıcı olarak silmek istediğine emin misin?",
      [
        { text: "VAZGEÇ", style: "cancel" },
        {
          text: "SİL",
          style: "destructive",
          onPress: async () => await deleteDoc(doc(db, col, id)),
        },
      ],
    );
  };

  // --- 📝 FORM MOTORU ---
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.4,
      base64: true,
    });
    if (!result.canceled)
      setImageUri(`data:image/jpeg;base64,${result.assets[0].base64}`);
  };

  const saveForm = async () => {
    if (!form.title)
      return Alert.alert("Hata", "Başlık girmeden sistem kaydı yapılamaz.");
    setProcessing(true);

    const collectionMap: any = {
      etkinlik: "etkinlikler",
      duyuru: "duyurular",
      firsat: "firsatlar",
    };
    const targetCol = collectionMap[activeTab];

    try {
      const payload = {
        ...form,
        image: imageUri,
        published: isPublished,
        updatedAt: serverTimestamp(),
        author: currentUser?.email,
        authorUid: currentUser?.uid,
      };

      if (editMode && selectedId) {
        await updateDoc(doc(db, targetCol, selectedId), payload);
      } else {
        await addDoc(collection(db, targetCol), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        // Burada bildirim tetiklenebilir
      }

      Alert.alert(
        "BAŞARILI",
        "Sistem verisi MOMO standartlarında güncellendi. ✅",
      );
      closeModal();
    } catch (e) {
      Alert.alert(
        "SİSTEM HATASI",
        "Veri tabanına yazma işlemi başarısız oldu.",
      );
    } finally {
      setProcessing(false);
    }
  };

  const openEdit = (item: any) => {
    setEditMode(true);
    setSelectedId(item.id);
    setForm({
      title: item.title || "",
      desc: item.desc || item.text || "",
      price: item.price || "",
      loc: item.loc || "",
      phone: item.phone || "",
      link: item.link || "",
      discount: item.discount || "%",
      quota: item.quota || "",
      category: item.category || "Genel",
    });
    setImageUri(item.image);
    setIsPublished(item.published ?? true);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setEditMode(false);
    setSelectedId(null);
    setForm({
      title: "",
      desc: "",
      price: "",
      loc: "",
      phone: "",
      link: "",
      discount: "%",
      quota: "",
      category: "Genel",
    });
    setImageUri(null);
  };

  // --- 🎨 RENDER BİLEŞENLERİ ---
  const renderHeader = () => (
    <LinearGradient
      colors={isDark ? ["#0f0c29", "#302b63"] : ["#3742fa", "#70a1ff"]}
      style={styles.headerGradient}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={pStyles.headerIcon}
        >
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>

        <View style={{ alignItems: "center" }}>
          <Text style={styles.headerTitle}>PATRON KOMUTA MERKEZİ</Text>
          <View style={pStyles.versionBadge}>
            <Text style={pStyles.versionText}>{stats.appVersion}</Text>
          </View>
        </View>

        <TouchableOpacity onPress={fetchData} style={pStyles.headerIcon}>
          <Ionicons name="sync-circle" size={30} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabScroll}
        contentContainerStyle={{ paddingRight: 40 }}
      >
        {[
          { id: "users", label: "Üyeler", icon: "people" },
          { id: "pazar", label: "Pazar", icon: "cart" },
          { id: "etkinlik", label: "Etkinlik", icon: "calendar" },
          { id: "duyuru", label: "Duyuru", icon: "megaphone" },
          { id: "firsat", label: "Fırsat", icon: "gift" },
          { id: "mesajlar", label: "Mesaj", icon: "chatbubbles" },
          { id: "analiz", label: "Analiz", icon: "analytics" },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id as TabType)}
            style={[styles.tabItem, activeTab === tab.id && styles.tabActive]}
          >
            <Ionicons
              name={tab.icon as any}
              size={14}
              color={activeTab === tab.id ? theme.primary : "#fff"}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === tab.id && {
                  color: theme.primary,
                  fontWeight: "900",
                },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </LinearGradient>
  );

  const renderItem = ({ item }: { item: any }) => {
    switch (activeTab) {
      case "users":
        return (
          <TouchableOpacity
            style={[
              styles.adminCard,
              {
                borderLeftColor: item.isAdmin
                  ? "#f1c40f"
                  : item.isVerified
                    ? "#3742fa"
                    : "#ccc",
              },
            ]}
            onPress={() => handleUserAction(item)}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View style={pStyles.avatarWrapper}>
                <Image
                  source={{
                    uri: item.photoURL || "https://via.placeholder.com/100",
                  }}
                  style={styles.userAvatar}
                />
                {item.isAdmin && (
                  <View style={pStyles.crown}>
                    <FontAwesome5 name="crown" size={8} color="#fff" />
                  </View>
                )}
              </View>
              <View style={{ marginLeft: 15, flex: 1 }}>
                <Text style={styles.cardTitle}>
                  {item.displayName || "Bilinmiyor"}
                </Text>
                <Text style={{ color: "#888", fontSize: 11 }}>
                  {item.email}
                </Text>
                <View style={pStyles.userBadges}>
                  {item.isAdmin && (
                    <Text
                      style={[pStyles.uBadge, { backgroundColor: "#f1c40f" }]}
                    >
                      ADMIN
                    </Text>
                  )}
                  {item.isVerified && (
                    <Text
                      style={[pStyles.uBadge, { backgroundColor: "#3742fa" }]}
                    >
                      ONAYLI
                    </Text>
                  )}
                  {item.university && (
                    <Text
                      style={[
                        pStyles.uBadge,
                        { backgroundColor: "#eee", color: "#666" },
                      ]}
                    >
                      {item.university}
                    </Text>
                  )}
                </View>
              </View>
              <Ionicons name="settings-sharp" size={18} color={theme.primary} />
            </View>
          </TouchableOpacity>
        );

      case "pazar":
        return (
          <View style={styles.adminCard}>
            <View style={{ flexDirection: "row" }}>
              <View>
                <Image
                  source={{ uri: item.thumbnail || item.images?.[0] }}
                  style={pStyles.pazarImg}
                />
                {item.images?.length > 1 && (
                  <View style={pStyles.imgCount}>
                    <Text style={{ color: "#fff", fontSize: 9 }}>
                      +{item.images.length}
                    </Text>
                  </View>
                )}
              </View>
              <View style={{ marginLeft: 15, flex: 1 }}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text
                  style={{ color: "#2ecc71", fontWeight: "900", fontSize: 18 }}
                >
                  {item.price}₺
                </Text>
                <Text style={{ color: "#888", fontSize: 11, marginTop: 5 }}>
                  👤 {item.sellerName}
                </Text>
                <View
                  style={[
                    pStyles.statusLabel,
                    {
                      backgroundColor:
                        item.status === "pending" ? "#f1c40f20" : "#2ecc7120",
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: item.status === "pending" ? "#f39c12" : "#27ae60",
                      fontSize: 10,
                      fontWeight: "bold",
                    }}
                  >
                    {item.status === "pending" ? "ONAY BEKLİYOR" : "YAYINDA"}
                  </Text>
                </View>
              </View>
            </View>
            <View style={pStyles.cardActions}>
              {item.status === "pending" && (
                <TouchableOpacity
                  onPress={() => handleMarketAction(item)}
                  style={[
                    styles.actionBtn,
                    { backgroundColor: "#2ecc71", flex: 3 },
                  ]}
                >
                  <Text style={styles.btnText}>YAYINLA</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={() => genericDelete(item.id, "market")}
                style={[
                  styles.actionBtn,
                  { backgroundColor: "#ff4757", flex: 1 },
                ]}
              >
                <Ionicons name="trash" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        );

      case "mesajlar":
        return (
          <View style={styles.adminCard}>
            <View style={pStyles.feedbackHeader}>
              <Text style={{ fontWeight: "bold", color: theme.primary }}>
                {item.email}
              </Text>
              <Text style={{ fontSize: 10, color: "#aaa" }}>
                {item.createdAt
                  ? new Date(item.createdAt.seconds * 1000).toLocaleDateString()
                  : ""}
              </Text>
            </View>
            <Text
              style={[styles.cardSubText, { color: theme.text, fontSize: 14 }]}
            >
              {item.message}
            </Text>
            <TouchableOpacity
              onPress={() => genericDelete(item.id, "feedback")}
              style={pStyles.deleteMsg}
            >
              <Text
                style={{ color: "#ff4757", fontWeight: "bold", fontSize: 11 }}
              >
                KAYDI SİL
              </Text>
            </TouchableOpacity>
          </View>
        );

      default: // Etkinlik, Duyuru, Fırsat
        return (
          <View style={styles.adminCard}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  {!item.published && (
                    <View style={pStyles.draftBadge}>
                      <Text style={{ color: "#fff", fontSize: 8 }}>TASLAK</Text>
                    </View>
                  )}
                  <Text style={styles.cardTitle}>{item.title}</Text>
                </View>
                <Text style={styles.cardSubText} numberOfLines={2}>
                  {item.desc || item.text}
                </Text>
                {item.loc && (
                  <Text style={pStyles.miniLoc}>
                    <Ionicons name="location" size={10} /> {item.loc}
                  </Text>
                )}
              </View>
              {item.image && (
                <Image source={{ uri: item.image }} style={pStyles.listImg} />
              )}
            </View>
            <View style={pStyles.cardActions}>
              <TouchableOpacity
                onPress={() => openEdit(item)}
                style={[
                  styles.actionBtn,
                  { backgroundColor: theme.primary, flex: 1 },
                ]}
              >
                <Ionicons name="pencil" size={16} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  genericDelete(
                    item.id,
                    activeTab === "etkinlik"
                      ? "etkinlikler"
                      : activeTab === "duyuru"
                        ? "duyurular"
                        : "firsatlar",
                  )
                }
                style={[
                  styles.actionBtn,
                  { backgroundColor: "#ff4757", flex: 1 },
                ]}
              >
                <Ionicons name="trash" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        );
    }
  };

  // --- 📊 ANALİZ PANELİ RENDER ---
  const renderAnaliz = () => (
    <ScrollView
      style={{ flex: 1, padding: 20 }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
      }
    >
      <View style={pStyles.analizHeader}>
        <Text style={styles.sectionTitle}>SİSTEM PERFORMANSI</Text>
        <Text style={{ color: "#888", fontSize: 11 }}>
          Son Güncelleme: {stats.lastSync}
        </Text>
      </View>

      <View style={styles.statsRow}>
        <AnalizBox
          val={stats.totalUsers}
          label="Toplam Üye"
          icon="people"
          color="#6c5ce7"
        />
        <AnalizBox
          val={stats.verifiedUsers}
          label="Onaylı Öğrenci"
          icon="school"
          color="#3742fa"
        />
      </View>

      <View style={styles.statsRow}>
        <AnalizBox
          val={stats.pendingAds}
          label="Bekleyen İlan"
          icon="hourglass"
          color="#f1c40f"
        />
        <AnalizBox
          val={stats.activeAds}
          label="Aktif Satış"
          icon="cart"
          color="#2ecc71"
        />
      </View>

      <View style={styles.statsRow}>
        <AnalizBox
          val={stats.totalEvents}
          label="Etkinlikler"
          icon="calendar"
          color="#e67e22"
        />
        <AnalizBox
          val={stats.feedbacks}
          label="Geri Bildirim"
          icon="mail"
          color="#e84393"
        />
      </View>

      <View
        style={[
          styles.adminCard,
          { marginTop: 20, backgroundColor: isDark ? "#1c1f26" : "#fff" },
        ]}
      >
        <Text style={pStyles.serverTitle}>Samsun Region Sunucu Durumu</Text>
        <View style={pStyles.serverRow}>
          <View style={pStyles.pulseContainer}>
            <View style={pStyles.pulse} />
          </View>
          <Text
            style={{ color: theme.text, marginLeft: 10, fontWeight: "600" }}
          >
            Firebase Online - High Performance
          </Text>
        </View>
        <View style={pStyles.divider} />
        <Text style={pStyles.serverInfo}>
          Sistem versiyonu v5.2 Platinum mimarisi ile uçtan uca şifrelenmiş ve
          optimize edilmiştir patron.
        </Text>
      </View>
    </ScrollView>
  );

  // --- Güncelleme Kontrol Fonksiyonu ---
  const checkSystemUpdates = async () => {
    setProcessing(true);
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        Alert.alert(
          "Güncelleme Var!",
          "Yeni bir deploy algılandı. İndiriliyor...",
        );
        await Updates.fetchUpdateAsync();
        await Updates.reloadAsync();
      } else {
        Alert.alert(
          "Sistem Güncel",
          "Şu an en son MOMO Platinum versiyonunu kullanıyorsun patron. ✅",
        );
      }
    } catch (e) {
      Alert.alert("Hata", "Güncelleme sunucusuna bağlanılamadı.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent />
      {renderHeader()}

      <View style={{ flex: 1 }}>
        {activeTab === "analiz" ? (
          renderAnaliz()
        ) : (
          <>
            {["etkinlik", "duyuru", "firsat"].includes(activeTab) && (
              <TouchableOpacity
                style={styles.addBtn}
                onPress={() => setModalVisible(true)}
              >
                <Ionicons name="add-circle" size={24} color="#fff" />
                <Text style={styles.addBtnText}>
                  YENİ {activeTab.toUpperCase()} OLUŞTUR
                </Text>
              </TouchableOpacity>
            )}

            {loading && !refreshing ? (
              <View style={{ flex: 1, justifyContent: "center" }}>
                <ActivityIndicator size="large" color={theme.primary} />
              </View>
            ) : (
              <FlatList
                data={dataList}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
                ListEmptyComponent={() => (
                  <View style={pStyles.emptyContainer}>
                    <Ionicons name="file-tray-outline" size={80} color="#ccc" />
                    <Text style={{ color: "#888", marginTop: 15 }}>
                      Kayıtlı veri bulunamadı patron.
                    </Text>
                  </View>
                )}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={fetchData}
                    tintColor={theme.primary}
                  />
                }
              />
            )}
          </>
        )}
      </View>

      {/* --- 📝 MASTER MODAL --- */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>
                  {editMode ? "İçeriği Güncelle" : `Yeni ${activeTab}`}
                </Text>
                <Text style={{ color: "#888", fontSize: 10 }}>
                  Platinum Editör v2.0
                </Text>
              </View>
              <TouchableOpacity onPress={closeModal}>
                <Ionicons name="close-circle" size={38} color="#ff4757" />
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 50 }}
            >
              <View style={styles.switchRow}>
                <Text style={{ color: theme.text, fontWeight: "bold" }}>
                  Yayına Al
                </Text>
                <Switch
                  value={isPublished}
                  onValueChange={setIsPublished}
                  trackColor={{ true: "#2ecc71" }}
                />
              </View>

              <Text style={styles.inputLabel}>İçerik Başlığı</Text>
              <TextInput
                style={styles.input}
                value={form.title}
                onChangeText={(t) => setForm({ ...form, title: t })}
                placeholder="Dikkat çekici bir başlık..."
                placeholderTextColor="#888"
              />

              <Text style={styles.inputLabel}>Görsel Yükle</Text>
              <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
                {imageUri ? (
                  <Image
                    source={{ uri: imageUri }}
                    style={{ width: "100%", height: "100%", borderRadius: 20 }}
                  />
                ) : (
                  <View style={{ alignItems: "center" }}>
                    <Ionicons
                      name="cloud-upload"
                      size={40}
                      color={theme.primary}
                    />
                    <Text
                      style={{
                        color: theme.primary,
                        fontSize: 12,
                        marginTop: 5,
                        fontWeight: "bold",
                      }}
                    >
                      MEDYA SEÇ
                    </Text>
                  </View>
                )}
              </TouchableOpacity>

              {activeTab === "etkinlik" && (
                <>
                  <Text style={styles.inputLabel}>Mekan / Konum</Text>
                  <TextInput
                    style={styles.input}
                    value={form.loc}
                    onChangeText={(t) => setForm({ ...form, loc: t })}
                    placeholder="Örn: OMÜ Yaşam Merkezi"
                  />
                  <View style={{ flexDirection: "row", gap: 10 }}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.inputLabel}>Ücret (₺)</Text>
                      <TextInput
                        style={styles.input}
                        value={form.price}
                        onChangeText={(t) => setForm({ ...form, price: t })}
                        keyboardType="numeric"
                        placeholder="0"
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.inputLabel}>Kontenjan</Text>
                      <TextInput
                        style={styles.input}
                        value={form.quota}
                        onChangeText={(t) => setForm({ ...form, quota: t })}
                        keyboardType="numeric"
                        placeholder="Sınırsız"
                      />
                    </View>
                  </View>
                </>
              )}

              {activeTab === "firsat" && (
                <View style={{ flexDirection: "row", gap: 10 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.inputLabel}>İndirim</Text>
                    <TextInput
                      style={styles.input}
                      value={form.discount}
                      onChangeText={(t) => setForm({ ...form, discount: t })}
                      placeholder="%20"
                    />
                  </View>
                  <View style={{ flex: 2 }}>
                    <Text style={styles.inputLabel}>Link</Text>
                    <TextInput
                      style={styles.input}
                      value={form.link}
                      onChangeText={(t) => setForm({ ...form, link: t })}
                      placeholder="https://..."
                    />
                  </View>
                </View>
              )}

              <Text style={styles.inputLabel}>Detaylı Açıklama</Text>
              <TextInput
                style={[
                  styles.input,
                  { height: 120, textAlignVertical: "top" },
                ]}
                value={form.desc}
                onChangeText={(t) => setForm({ ...form, desc: t })}
                multiline
                placeholder="Tüm detayları buraya dök kanka..."
                placeholderTextColor="#888"
              />

              <TouchableOpacity
                style={[
                  styles.mainSaveBtn,
                  { backgroundColor: processing ? "#ccc" : "#2ecc71" },
                ]}
                onPress={saveForm}
                disabled={processing}
              >
                {processing ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.mainSaveBtnText}>
                    {editMode
                      ? "GÜNCELLEMEYİ KAYDET"
                      : "SİSTEME KAYDET VE YAYINLA"}
                  </Text>
                )}
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

// --- 📊 ANALİZ KUTUSU BİLEŞENİ ---
const AnalizBox = ({ val, label, icon, color }: any) => (
  <View style={pStyles.statBox}>
    <View style={[pStyles.iconBg, { backgroundColor: color + "20" }]}>
      <Ionicons name={icon} size={20} color={color} />
    </View>
    <Text style={[pStyles.statVal, { color: color }]}>{val}</Text>
    <Text style={pStyles.statLab}>{label}</Text>
  </View>
);

// --- 💅 PATRON ÖZEL STİLLER ---
const pStyles = StyleSheet.create({
  headerIcon: {
    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
  },
  versionBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 4,
  },
  versionText: { color: "#fff", fontSize: 8, fontWeight: "bold" },
  avatarWrapper: { position: "relative" },
  crown: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#f1c40f",
    borderRadius: 8,
    padding: 3,
    borderWidth: 1,
    borderColor: "#fff",
  },
  userBadges: { flexDirection: "row", gap: 4, marginTop: 6 },
  uBadge: {
    fontSize: 8,
    fontWeight: "900",
    color: "#fff",
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  pazarImg: { width: 80, height: 80, borderRadius: 15 },
  imgCount: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 4,
    borderRadius: 5,
  },
  statusLabel: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 8,
  },
  cardActions: { flexDirection: "row", gap: 10, marginTop: 15 },
  feedbackHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingBottom: 5,
  },
  deleteMsg: { alignSelf: "flex-end", marginTop: 10 },
  miniLoc: { fontSize: 10, color: "#888", marginTop: 5 },
  listImg: { width: 60, height: 60, borderRadius: 12 },
  draftBadge: {
    backgroundColor: "#ff4757",
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    marginRight: 8,
  },
  analizHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    elevation: 4,
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  statVal: { fontSize: 22, fontWeight: "900" },
  statLab: { fontSize: 10, color: "#888", fontWeight: "bold", marginTop: 4 },
  serverTitle: { fontWeight: "bold", fontSize: 14, marginBottom: 12 },
  serverRow: { flexDirection: "row", alignItems: "center" },
  serverInfo: {
    fontSize: 11,
    color: "#888",
    marginTop: 12,
    fontStyle: "italic",
  },
  pulseContainer: {
    width: 12,
    height: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  pulse: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#2ecc71" },
  divider: { height: 1, backgroundColor: "#eee", marginVertical: 15 },
  emptyContainer: { alignItems: "center", marginTop: 100, opacity: 0.5 },
});
