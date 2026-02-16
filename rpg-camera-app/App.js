import { CameraView, useCameraPermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import { useRef, useState } from "react";
import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function App() {
  const cameraRef = useRef(null);

  const [permission, requestPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] =
    MediaLibrary.usePermissions();

  const [heroName, setHeroName] = useState("");
  const [photoUri, setPhotoUri] = useState(null);
  const [cameraVisible, setCameraVisible] = useState(false);
  const [facing, setFacing] = useState("front"); 

  const takePhoto = async () => {
    if (!cameraRef.current) return;
  
    const photo = await cameraRef.current.takePictureAsync();
  
    if (mediaPermission?.granted) {
      const asset = await MediaLibrary.createAssetAsync(photo.uri);
  
     
      setPhotoUri(asset.localUri ?? asset.uri);
    } else {
      setPhotoUri(photo.uri);
    }
  
    setCameraVisible(false);
    Alert.alert("Sukces", "Zdjęcie zapisane i przypisane do profilu");
  };
  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Brak dostępu do kamery</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Udziel dostępu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚔️ Profil Bohatera RPG</Text>

      <TextInput
        style={styles.input}
        placeholder="Wpisz imię bohatera"
        placeholderTextColor="#c9a24d"
        value={heroName}
        onChangeText={setHeroName}
      />

      {/* RAMKA BOHATERA */}
      <View style={styles.avatarFrame}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.avatarImage} />
        ) : (
          <Text style={styles.avatarPlaceholder}>Brak zdjęcia</Text>
        )}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={async () => {
          if (!mediaPermission?.granted) {
            await requestMediaPermission();
          }
          setCameraVisible(true);
        }}
      >
        <Text style={styles.buttonText}>📸 Zrób zdjęcie</Text>
      </TouchableOpacity>

      {/* KAMERA */}
      {cameraVisible && (
        <View style={styles.cameraContainer}>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing={facing}
          />

          <View style={styles.cameraControls}>
            <TouchableOpacity
              style={styles.switchButton}
              onPress={() =>
                setFacing((prev) => (prev === "front" ? "back" : "front"))
              }
            >
              <Text style={styles.controlText}>🔄</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.captureButton}
              onPress={takePhoto}
            >
              <Text style={styles.captureText}>📷</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {heroName !== "" && photoUri && (
        <View style={styles.profile}>
          <Text style={styles.profileText}>🛡 Bohater: {heroName}</Text>
        </View>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1b1208",
    alignItems: "center",
    paddingTop: 50,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#f5c16c",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  text: {
    color: "#fff",
    marginBottom: 20,
  },
  input: {
    width: "85%",
    borderWidth: 1,
    borderColor: "#c9a24d",
    borderRadius: 10,
    padding: 10,
    color: "#fff",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#8b6b2e",
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    width: "70%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  avatarFrame: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: "#c9a24d",
    backgroundColor: "#2b1c0f",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 100,
  },
  avatarPlaceholder: {
    color: "#c9a24d",
  },

 
  cameraContainer: {
    width: "90%",
    height: 350,
    borderRadius: 16,
    overflow: "hidden",
    marginTop: 10,
  },
  camera: {
    width: "100%",
    height: "100%",
  },
  cameraControls: {
    position: "absolute",
    bottom: 20,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
  },
  switchButton: {
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 12,
    borderRadius: 30,
  },
  controlText: {
    fontSize: 24,
    color: "#fff",
  },
  captureButton: {
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 12,
    borderRadius: 30,
  },
  captureText: {
    fontSize: 28,
    color: "#fff",
  },

  profile: {
    marginTop: 20,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#2b1c0f",
  },
  profileText: {
    color: "#f5c16c",
    fontSize: 18,
  },
});