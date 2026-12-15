package com.nicardmanagement

import com.facebook.react.bridge.Promise

import ae.network.nicardmanagementsdk.api.implementation.NICardManagement
import ae.network.nicardmanagementsdk.api.models.output.NIErrorResponse
import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Arguments
import com.niwrappercardmanagementrn.deserializePerson
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch


class NiCardManagementModule(reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String {
    return NAME
  }

  // The native SDK can wrap root causes (e.g. a stripped BouncyCastle provider) in generic
  // messages, so the whole chain is reported when there is one.
  private fun describe(throwable: Throwable): String {
    val chain = generateSequence(throwable) { it.cause }.toList()
    if (chain.size == 1) {
      return throwable.message ?: throwable::class.java.simpleName
    }

    return chain.joinToString(" | caused by ") {
      "${it::class.java.simpleName}: ${it.message ?: "no message"}"
    }
  }

  private fun makeBridgeError(error: NIErrorResponse) = Arguments.createMap().apply {
    putString("domain", "com.NICardManagementSDK")
    putString("code", error.error.name)
    putString("message", error.errorMessage)
    runCatching {
      error.javaClass.getMethod("getUniqueReferenceCode").invoke(error) as? String
    }.getOrNull()?.let {
      putString("uniqueReferenceCode", it)
    }
  }

      @ReactMethod
    fun getCardDetails(inputJsonString: String, cb: Callback) {
        val scope = CoroutineScope(Dispatchers.Main)

        scope.launch {
            try {
                val input = deserializePerson(inputJsonString)
                if (input != null) {
                    val detailsResponse = NICardManagement.getCardDetails(input)

                    if (detailsResponse.isError != null) {
                        cb.invoke(makeBridgeError(detailsResponse.isError!!), null)
                    } else {
                        val response = Arguments.createMap()
                        response.putString("clearPan", detailsResponse.details!!.clearPan)
                        response.putString("maskedPan", detailsResponse.details!!.maskedPan)
                        response.putString("expiry", detailsResponse.details!!.expiry)
                        response.putString("clearCVV2", detailsResponse.details!!.clearCVV2)
                        response.putString("cardholderName", detailsResponse.details!!.clearCardholderName)
                        cb.invoke(null, response)
                    }
                } else {
                    cb.invoke("Error parsing input JSON", null)
                }
            } catch (e: Exception) {
                cb.invoke(describe(e), null)
            }
        }
    }


    @ReactMethod
    fun setPin(pin: String, inputJsonString: String, cb: Callback) {
        val scope = CoroutineScope(Dispatchers.Main)

        scope.launch {
            try {
                val input = deserializePerson(inputJsonString)
                if (input != null) {
                    val detailsResponse = NICardManagement.setPin(pin, input)

                    if (detailsResponse.isError != null) {
                        cb.invoke(makeBridgeError(detailsResponse.isError!!), null)
                    } else {
                        val response = detailsResponse.isSuccess!!.message
                        cb.invoke(null, response)
                    }
                } else {
                    cb.invoke("Error parsing input JSON", null)
                }
            } catch (e: Exception) {
                cb.invoke(describe(e), null)
            }
        }
    }

    @ReactMethod
    fun verifyPin(pin: String, inputJsonString: String, cb: Callback) {
        val scope = CoroutineScope(Dispatchers.Main)

        scope.launch {
            try {
                val input = deserializePerson(inputJsonString)
                if (input != null) {
                    val detailsResponse = NICardManagement.verifyPin(pin, input)

                    if (detailsResponse.isError != null) {
                        cb.invoke(makeBridgeError(detailsResponse.isError!!), null)
                    } else {
                        val response = detailsResponse.isSuccess!!.message
                        cb.invoke(null, response)
                    }
                } else {
                    cb.invoke("Error parsing input JSON", null)
                }
            } catch (e: Exception) {
                cb.invoke(describe(e), null)
            }
        }
    }

    @ReactMethod
    fun changePin(oldPin: String, newPin: String, inputJsonString: String, cb: Callback) {
        val scope = CoroutineScope(Dispatchers.Main)

        scope.launch {
            try {
                val input = deserializePerson(inputJsonString)
                if (input != null) {
                    val detailsResponse = NICardManagement.changePin(oldPin, newPin, input)

                    if (detailsResponse.isError != null) {
                        cb.invoke(makeBridgeError(detailsResponse.isError!!), null)
                    } else {
                        val response = detailsResponse.isSuccess!!.message
                        cb.invoke(null, response)
                    }
                } else {
                    cb.invoke("Error parsing input JSON", null)
                }
            } catch (e: Exception) {
                cb.invoke(describe(e), null)
            }
        }
    }

    @ReactMethod
    fun getPin(inputJsonString: String, cb: Callback) {
        val scope = CoroutineScope(Dispatchers.Main)

        scope.launch {
            try {
                val input = deserializePerson(inputJsonString)
                if (input != null) {
                    val detailsResponse = NICardManagement.viewPin(input)

                    if (detailsResponse.error != null) {
                        cb.invoke(makeBridgeError(detailsResponse.error!!), null)
                    } else {
                        val response = detailsResponse.pin!!.encrypted_pin
                        cb.invoke(null, response)
                    }
                } else {
                    cb.invoke("Error parsing input JSON", null)
                }
            } catch (e: Exception) {
                cb.invoke(describe(e), null)
            }
        }
    }

  companion object {
    const val NAME = "NiCardManagement"
  }
}
