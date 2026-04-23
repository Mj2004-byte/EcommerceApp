import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HomeScreen from './android/app/src/main/screen/HomeScreen';
import ProductDetailScreen from './android/app/src/main/screen/product_detailscreen';
import CartScreen from './android/app/src/main/screen/cartScreen';
import {CartContext} from './android/app/src/context/CartContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const splashDurationMs = 1800;
const profileStorageKey = '@ecommerceapp:user_profile';
const cartStorageKey = '@ecommerceapp:cart_items';
const emptyProfile = {userName: '', email: '', phone: '', address: ''};
const getCartItemId = product =>
  `${product.id}-${product.selectedSize || 'M'}-${product.selectedColor || '#000000'}`;
const memoryStorage = {};

let safeNativeStorage = null;
try {
  // Keep app usable when native AsyncStorage module is unavailable.
  // eslint-disable-next-line @typescript-eslint/no-var-requires, global-require
  safeNativeStorage = require('@react-native-async-storage/async-storage').default;
} catch (error) {
  safeNativeStorage = null;
}

const storage = {
  getItem: async key => {
    if (!safeNativeStorage) {
      return memoryStorage[key] ?? null;
    }

    try {
      return await safeNativeStorage.getItem(key);
    } catch (error) {
      return memoryStorage[key] ?? null;
    }
  },
  setItem: async (key, value) => {
    memoryStorage[key] = value;
    if (!safeNativeStorage) {
      return;
    }

    try {
      await safeNativeStorage.setItem(key, value);
    } catch (error) {
      // Ignore persistence failures so app doesn't white-screen.
    }
  },
};

const centerScreen = {
  flex: 1,
  alignItems: 'center' as const,
  justifyContent: 'center' as const,
};

const ReorderScreen = () => (
  <View style={centerScreen}>
    <Text>Reorder Screen</Text>
  </View>
);

const AccountScreen = ({profile}) => {
  const {userName, email, phone, address} = profile;

  return (
    <ScrollView contentContainerStyle={styles.accountContainer}>
      <Image source={require('./android/app/src/Assests/am.png')} style={styles.accountAvatar} />
      <Text style={styles.accountTitle}>My Account</Text>
      <Text style={styles.accountSubtitle}>Personal details from login</Text>

      <View style={styles.fieldContainer}>
        <Text style={styles.fieldLabel}>Full Name</Text>
        <TextInput value={userName} editable={false} style={styles.fieldValue} />
      </View>
      <View style={styles.fieldContainer}>
        <Text style={styles.fieldLabel}>Email</Text>
        <TextInput value={email} editable={false} style={styles.fieldValue} />
      </View>
      <View style={styles.fieldContainer}>
        <Text style={styles.fieldLabel}>Phone</Text>
        <TextInput value={phone} editable={false} style={styles.fieldValue} />
      </View>
      <View style={styles.fieldContainer}>
        <Text style={styles.fieldLabel}>Address</Text>
        <TextInput value={address} editable={false} style={styles.fieldValue} />
      </View>
    </ScrollView>
  );
};

const LoginScreen = ({onSaveProfile}) => {
  const [form, setForm] = useState(emptyProfile);

  const updateField = (key, value) => {
    setForm(prev => ({...prev, [key]: value}));
  };

  const isFormValid =
    form.userName.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.address.trim();

  return (
    <View style={styles.loginContainer}>
      <Image source={require('./android/app/src/Assests/icon.png')} style={styles.loginLogo} />
      <Text style={styles.loginTitle}>Welcome</Text>
      <Text style={styles.loginSubtitle}>Enter your details to continue</Text>
      <Text style={styles.loginDeveloperText}>Developed by Manish</Text>

      <TextInput
        placeholder="Full Name"
        value={form.userName}
        onChangeText={value => updateField('userName', value)}
        style={styles.loginInput}
      />
      <TextInput
        placeholder="Email"
        value={form.email}
        onChangeText={value => updateField('email', value)}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.loginInput}
      />
      <TextInput
        placeholder="Phone"
        value={form.phone}
        onChangeText={value => updateField('phone', value)}
        keyboardType="phone-pad"
        style={styles.loginInput}
      />
      <TextInput
        placeholder="Address"
        value={form.address}
        onChangeText={value => updateField('address', value)}
        style={styles.loginInput}
      />

      <TouchableOpacity
        style={[styles.loginButton, !isFormValid && styles.loginButtonDisabled]}
        disabled={!isFormValid}
        onPress={() =>
          onSaveProfile({
            userName: form.userName.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            address: form.address.trim(),
          })
        }>
        <Text style={styles.loginButtonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

const SplashScreen = () => (
  <View style={styles.splashContainer}>
    <Image source={require('./android/app/src/Assests/icon.png')} style={styles.splashLogo} />
    <Text style={styles.splashTitle}>Ecommerce App</Text>
    <Text style={styles.splashSubtitle}>Developed by Manish</Text>
  </View>
);

const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="HOME" component={HomeScreen} />
      <Stack.Screen name="PRODUCT_DETAILS" component={ProductDetailScreen} />
    </Stack.Navigator>
  );
};

export default function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(() => process.env.NODE_ENV !== 'test');
  const [profile, setProfile] = useState(() =>
    process.env.NODE_ENV === 'test' ? emptyProfile : null,
  );
  const [isProfileLoading, setIsProfileLoading] = useState(() => process.env.NODE_ENV !== 'test');
  const [cartItems, setCartItems] = useState([]);
  const [isCartHydrated, setIsCartHydrated] = useState(() => process.env.NODE_ENV === 'test');

  useEffect(() => {
    if (process.env.NODE_ENV === 'test') {
      return;
    }

    const timer = setTimeout(() => {
      setIsSplashVisible(false);
    }, splashDurationMs);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV === 'test') {
      return;
    }

    const loadProfile = async () => {
      try {
        const savedProfile = await storage.getItem(profileStorageKey);
        if (savedProfile) {
          setProfile(JSON.parse(savedProfile));
        }
      } catch (error) {
        // Keep app usable if storage read fails.
      } finally {
        setIsProfileLoading(false);
      }
    };

    loadProfile();
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV === 'test') {
      return;
    }

    const loadCart = async () => {
      try {
        const savedCart = await storage.getItem(cartStorageKey);
        if (!savedCart) {
          return;
        }

        const parsedCart = JSON.parse(savedCart);
        if (Array.isArray(parsedCart)) {
          setCartItems(parsedCart);
        }
      } catch (error) {
        // Keep app usable if storage read fails or JSON is invalid.
      } finally {
        setIsCartHydrated(true);
      }
    };

    loadCart();
  }, []);

  useEffect(() => {
    if (!isCartHydrated) {
      return;
    }

    storage.setItem(cartStorageKey, JSON.stringify(cartItems)).catch(() => {
      // Ignore cart persistence failures to keep shopping flow functional.
    });
  }, [cartItems, isCartHydrated]);

  const handleSaveProfile = async nextProfile => {
    setProfile(nextProfile);
    await storage.setItem(profileStorageKey, JSON.stringify(nextProfile));
  };

  const addToCart = product => {
    const cartId = getCartItemId(product);
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.cartId === cartId);
      if (existingIndex === -1) {
        return [...prev, {...product, cartId, quantity: 1}];
      }

      return prev.map(item =>
        item.cartId === cartId ? {...item, quantity: (item.quantity || 1) + 1} : item,
      );
    });
  };

  const removeFromCart = cartId => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const increaseCartItemQuantity = cartId => {
    setCartItems(prev =>
      prev.map(item =>
        item.cartId === cartId ? {...item, quantity: (item.quantity || 1) + 1} : item,
      ),
    );
  };

  const decreaseCartItemQuantity = cartId => {
    setCartItems(prev =>
      prev
        .map(item =>
          item.cartId === cartId ? {...item, quantity: Math.max((item.quantity || 1) - 1, 0)} : item,
        )
        .filter(item => (item.quantity || 0) > 0),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartBadgeCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  if (isSplashVisible) {
    return <SplashScreen />;
  }

  if (isProfileLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#E96E6E" />
      </View>
    );
  }

  if (!profile) {
    return <LoginScreen onSaveProfile={handleSaveProfile} />;
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseCartItemQuantity,
        decreaseCartItemQuantity,
        clearCart,
      }}>
      <NavigationContainer>
        <Tab.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#007bff',
          tabBarInactiveTintColor: 'gray',
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
            marginBottom: 2,
          },
          tabBarStyle: {
            height: 68,
            paddingTop: 6,
            paddingBottom: 8,
          },
        }}>
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{
            tabBarIcon: ({color, size}) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Reorder"
          component={ReorderScreen}
          options={{
            tabBarIcon: ({color, size}) => (
              <Ionicons name="repeat-outline" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Account"
          children={() => <AccountScreen profile={profile} />}
          options={{
            tabBarIcon: ({color, size}) => (
              <Ionicons name="person-outline" size={size} color={color} />
            ),
          }}
        />
          <Tab.Screen
            name="Cart"
            component={CartScreen}
            options={{
              tabBarIcon: ({color, size}) => (
                <Ionicons name="cart-outline" size={size} color={color} />
              ),
              tabBarBadge: cartBadgeCount ? cartBadgeCount : undefined,
            }}
          />
        </Tab.Navigator>
        <Text style={styles.developerText}>Developed by Manish</Text>
      </NavigationContainer>
    </CartContext.Provider>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: '#FFF6FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashLogo: {
    height: 120,
    width: 120,
    borderRadius: 24,
  },
  splashTitle: {
    marginTop: 20,
    fontSize: 26,
    fontWeight: '700',
    color: '#242424',
  },
  splashSubtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#555555',
    fontWeight: '500',
  },
  developerText: {
    textAlign: 'center',
    color: '#7A7A7A',
    fontSize: 12,
    marginBottom: 10,
    marginTop: 4,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF6FA',
  },
  loginContainer: {
    flex: 1,
    backgroundColor: '#FFF6FA',
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  loginLogo: {
    width: 88,
    height: 88,
    borderRadius: 16,
    alignSelf: 'center',
    marginBottom: 14,
  },
  loginTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#222222',
    textAlign: 'center',
  },
  loginSubtitle: {
    textAlign: 'center',
    color: '#666666',
    marginTop: 6,
    marginBottom: 18,
    fontSize: 15,
  },
  loginDeveloperText: {
    textAlign: 'center',
    color: '#7A7A7A',
    marginBottom: 14,
    fontSize: 13,
    fontWeight: '500',
  },
  loginInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 10,
    color: '#222222',
  },
  loginButton: {
    backgroundColor: '#E96E6E',
    borderRadius: 12,
    marginTop: 6,
  },
  loginButtonDisabled: {
    opacity: 0.45,
  },
  loginButtonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    paddingVertical: 12,
  },
  accountContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
    backgroundColor: '#FFF6FA',
  },
  accountAvatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignSelf: 'center',
    marginBottom: 12,
  },
  accountTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: '#222222',
  },
  accountSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666666',
    marginTop: 4,
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 6,
    fontWeight: '600',
  },
  fieldValue: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#222222',
  },
});
