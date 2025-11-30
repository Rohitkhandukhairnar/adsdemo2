import React, {useEffect, useState} from 'react';
import {View, Text, Image, StyleSheet, ActivityIndicator, Button} from 'react-native';
import {
  NativeAd,
  NativeAdView,
  TestIds,
  NativeMediaView,
  NativeAssetType,
  NativeAdEventType,
  NativeAsset,
  NativeAdChoicesPlacement,
} from 'react-native-google-mobile-ads';

export default function NativeVideoAdScreen(props) {
  const [nativeAd, setNativeAd] = useState(null);

  useEffect(() => {
    NativeAd.createForAdRequest(TestIds.NATIVE_VIDEO, {
      requestNonPersonalizedAdsOnly: true,
      startVideoMuted: false,
    })
      .then(setNativeAd)
      .catch(error => console.error('Failed to load native ad:', error));
  }, []);

  if (!nativeAd) {
    return (
      <View style={styles.container}>
        <ActivityIndicator
          size={'large'}
          color={'#485fef'}
          style={StyleSheet.absoluteFillObject}
        />
      </View>
    );
  }

  console.log(nativeAd);

  return (
    <View style={styles.container}>
      <NativeAdView nativeAd={nativeAd} style={styles.adContainer}>
        <View style={styles.adContent}>
          {nativeAd.icon?.url && (
            <Image
              source={{uri: nativeAd.icon.url}}
              style={styles.icon}
              resizeMode="contain"
            />
          )}

          <Text style={styles.headline}>{nativeAd.headline}</Text>

          <Text style={styles.tagline}>{nativeAd.body}</Text>

          {nativeAd.advertiser && (
            <Text style={styles.advertiser}>{nativeAd.advertiser}</Text>
          )}
          {nativeAd.price && (
            <Text style={styles.tagline}>{nativeAd.price}</Text>
          )}

          <NativeMediaView style={styles.media} resizeMode="cover" />

          <Button
            title={nativeAd.callToAction || 'Learn More'}
            onPress={() => console.log('Ad clicked!')}
            color="#007AFF"
          />
        </View>
      </NativeAdView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  adContainer: {
    width: '90%',
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
  adContent: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  icon: {
    width: 40,
    height: 40,
    marginBottom: 8,
  },
  headline: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  advertiser: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  media: {
    width: '100%',
    height: 'auto', // Adjust height for video playback
    marginBottom: 8,
    resizeMode: 'cover',
  },
});