package com.walletapp

import android.os.Build
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Promise
import java.util.Locale

class LanguageModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "LanguageModule"
    }

    @ReactMethod
    fun getLanguage(promise: Promise) {
      try {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            promise.resolve(Locale.getDefault().toLanguageTag())
            return
        }
        promise.resolve(Locale.getDefault().language)
      } catch (e: Exception) {
        promise.reject("Error", "failed.to.get.language", e)
      }
    }
}