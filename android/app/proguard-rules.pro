# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:
# Keep WebSocket classes
-keep class okhttp3.** { *; }
-keep class okio.** { *; }

# Don't warn about OkHttp or Okio
-dontwarn okhttp3.**
-dontwarn okio.**

# Keep annotations
-keepattributes Signature
-keepattributes *Annotation*

# Keep WebSocket-related classes if using a library
-keep class com.facebook.react.modules.network.** { *; }