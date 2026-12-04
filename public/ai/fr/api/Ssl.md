# orbis/Ssl.h

```c
#include <orbis/Ssl.h>
```

## Types (Ssl.h)

```c
typedef struct SslPem {
	char *ptr;
	size_t size;
} SslPem;
```

## Fonctions avec prototype (Ssl.h)

### sceSslInit

Initialise SSL avec un pool de la taille indiquée.

- Header: `orbis/Ssl.h` (line 288)
- Édition de liens: `-lSceSsl`
- NID: `hdpVEUDFW3s`

```c
int32_t sceSslInit(size_t poolSize);
```

**Paramètres**

1. `poolSize` (`size_t`): Taille du pool en octets.

**Retour**: `int32_t` : Identifiant de contexte SSL, négatif en cas d'erreur.

**Utilisation dans les exemples**

`samples/net_http/net_http/main.c:51`

```cpp
		libnetMemId = ret;

		printf("sceSsl init");
		ret = sceSslInit(SSL_POOLSIZE);
		if (ret < 0) {
			printf("sceSslInit() error: 0x%08X\n", ret);
			return HTTP_FAILED;
```

`samples/net_http/net_http/main.c:53`

```cpp
		printf("sceSsl init");
		ret = sceSslInit(SSL_POOLSIZE);
		if (ret < 0) {
			printf("sceSslInit() error: 0x%08X\n", ret);
			return HTTP_FAILED;
		}
		libsslCtxId = ret;
```


**Commits ayant modifié la déclaration**: b48ec8d, 07bd286, 4250bf6

**Guides**: network

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (Ssl.h)

```text
CA_MGMT_allocCertDistinguishedName  Pgt0gg14ewU  -lSceSsl
CA_MGMT_certDistinguishedNameCompare  wJ5jCpkCv-c  -lSceSsl
CA_MGMT_convertKeyBlobToPKCS8Key  Vc2tb-mWu78  -lSceSsl
CA_MGMT_convertKeyDER  IizpdlgPdpU  -lSceSsl
CA_MGMT_convertKeyPEM  Y-5sBnpVclY  -lSceSsl
CA_MGMT_convertPKCS8KeyToKeyBlob  jb6LuBv9weg  -lSceSsl
CA_MGMT_convertProtectedPKCS8KeyToKeyBlob  ExsvtKwhWoM  -lSceSsl
CA_MGMT_decodeCertificate  AvoadUUK03A  -lSceSsl
CA_MGMT_enumAltName  S0DCFBqmhQY  -lSceSsl
CA_MGMT_enumCrl  Xt+SprLPiVQ  -lSceSsl
CA_MGMT_extractAllCertDistinguishedName  4HzS6Vkd-uU  -lSceSsl
CA_MGMT_extractBasicConstraint  W80mmhRKtH8  -lSceSsl
CA_MGMT_extractCertASN1Name  7+F9pr5g26Q  -lSceSsl
CA_MGMT_extractCertTimes  KsvuhF--f6k  -lSceSsl
CA_MGMT_extractKeyBlobEx  Md+HYkCBZB4  -lSceSsl
CA_MGMT_extractKeyBlobTypeEx  rFiChDgHkGQ  -lSceSsl
CA_MGMT_extractPublicKeyInfo  9bKYzKP6kYU  -lSceSsl
CA_MGMT_extractSerialNum  xXCqbDBx6mA  -lSceSsl
CA_MGMT_extractSignature  xakUpzS9qv0  -lSceSsl
CA_MGMT_free  m7EXDQRv7NU  -lSceSsl
CA_MGMT_freeCertDistinguishedName  64t1HKepy1Q  -lSceSsl
CA_MGMT_freeCertDistinguishedNameOnStack  d7AAqdK2IDo  -lSceSsl
CA_MGMT_freeCertificate  PysF6pUcK-o  -lSceSsl
CA_MGMT_freeKeyBlob  ipLIammTj2Q  -lSceSsl
CA_MGMT_freeSearchDetails  C05CUtDViqU  -lSceSsl
CA_MGMT_getCertSignAlgoType  tq511UiaNlE  -lSceSsl
CA_MGMT_keyBlobToDER  1e46hRscIE8  -lSceSsl
CA_MGMT_keyBlobToPEM  5U2j47T1l70  -lSceSsl
CA_MGMT_makeKeyBlobEx  +oCOy8+4at8  -lSceSsl
CA_MGMT_rawVerifyOID  YMbRl6PNq5U  -lSceSsl
CA_MGMT_reorderChain  O+JTn8Dwan8  -lSceSsl
CA_MGMT_returnCertificatePrints  he6CvWiX3iM  -lSceSsl
CA_MGMT_verifyCertWithKeyBlob  w5ZBRGN1lzY  -lSceSsl
CA_MGMT_verifySignature  5e5rj-coUv8  -lSceSsl
CERT_checkCertificateIssuer  6nH53ruuckc  -lSceSsl
CERT_checkCertificateIssuer2  MB3EExhoaJQ  -lSceSsl
CERT_checkCertificateIssuerSerialNumber  sDUV9VsqJD8  -lSceSsl
CERT_CompSubjectAltNames  FXCfp5CwcPk  -lSceSsl
CERT_CompSubjectAltNames2  szJ8gsZdoHE  -lSceSsl
CERT_CompSubjectAltNamesExact  1aewkTBcGEY  -lSceSsl
CERT_CompSubjectCommonName  gdWmmelQC1k  -lSceSsl
CERT_CompSubjectCommonName2  6Z-n6acrhTs  -lSceSsl
CERT_ComputeBufferHash  p12OhhUCGEE  -lSceSsl
CERT_decryptRSASignature  5G+Z9vXPWYU  -lSceSsl
CERT_decryptRSASignatureBuffer  WZCBPnvf0fw  -lSceSsl
CERT_enumerateAltName  AvjnXHAa7G0  -lSceSsl
CERT_enumerateAltName2  goUd71Bv0lk  -lSceSsl
CERT_enumerateCRL  tf3dP8kVauc  -lSceSsl
CERT_enumerateCRL2  noRFMfbcI-g  -lSceSsl
CERT_enumerateCRLAux  Xy4cdu44Xr0  -lSceSsl
CERT_extractAllDistinguishedNames  2FPKT8OxHxo  -lSceSsl
CERT_extractDistinguishedNames  xyd+kSAhtSw  -lSceSsl
CERT_extractDistinguishedNames2  BQIv6mcPFRM  -lSceSsl
CERT_extractDistinguishedNamesFromName  nxcdqUGDgW8  -lSceSsl
CERT_extractRSAKey  u82YRvIENeo  -lSceSsl
CERT_extractSerialNum  HBWarJFXoCM  -lSceSsl
CERT_extractSerialNum2  8Lemumnt1-8  -lSceSsl
CERT_extractValidityTime  JhanUiHOg-M  -lSceSsl
CERT_extractValidityTime2  6ocfVwswH-E  -lSceSsl
CERT_getCertExtension  8FqgR3V7gHs  -lSceSsl
CERT_getCertificateExtensions  sRIARmcXPHE  -lSceSsl
CERT_getCertificateExtensions2  ABAA2f3PM8k  -lSceSsl
CERT_getCertificateIssuerSerialNumber  CATkBsr20tY  -lSceSsl
CERT_getCertificateIssuerSerialNumber2  JpnKObUJsxQ  -lSceSsl
CERT_getCertificateKeyUsage  jp75ki1UzRU  -lSceSsl
CERT_getCertificateKeyUsage2  prSVrFdvQiU  -lSceSsl
CERT_getCertificateSubject  8+UPqcEgsYg  -lSceSsl
CERT_getCertificateSubject2  X-rqVhPnKJI  -lSceSsl
CERT_getCertSignAlgoType  Pt3o1t+hh1g  -lSceSsl
CERT_GetCertTime  oNJNApmHV+M  -lSceSsl
CERT_getNumberOfChild  GCPUCV9k1Mg  -lSceSsl
CERT_getRSASignatureAlgo  lCB1AE4xSkE  -lSceSsl
CERT_getSignatureItem  +7U74Zy7gKg  -lSceSsl
CERT_getSubjectCommonName  hOABTkhp6NM  -lSceSsl
CERT_getSubjectCommonName2  3CECWZfBTVg  -lSceSsl
CERT_isRootCertificate  OP-VhFdtkmo  -lSceSsl
CERT_isRootCertificate2  0iwGE4M4DU8  -lSceSsl
CERT_rawVerifyOID  pWg3+mTkoTI  -lSceSsl
CERT_rawVerifyOID2  HofoEUZ5mOM  -lSceSsl
CERT_setKeyFromSubjectPublicKeyInfo  w2lGr-89zLc  -lSceSsl
CERT_setKeyFromSubjectPublicKeyInfoCert  OeGeb9Njons  -lSceSsl
CERT_STORE_addCertAuthority  N+UDju8zxtE  -lSceSsl
CERT_STORE_addIdentity  pIZfvPaYmrs  -lSceSsl
CERT_STORE_addIdentityNakedKey  D6QBgLq-nlc  -lSceSsl
CERT_STORE_addIdentityPSK  uAHc6pgeFaQ  -lSceSsl
CERT_STORE_addIdentityWithCertificateChain  xdxuhUkYalI  -lSceSsl
CERT_STORE_addTrustPoint  OcZJcxANLfw  -lSceSsl
CERT_STORE_createStore  gu0eRZMqTu8  -lSceSsl
CERT_STORE_findCertBySubject  s1tJ1zBkky4  -lSceSsl
CERT_STORE_findIdentityByTypeFirst  4aXDehFZLDA  -lSceSsl
CERT_STORE_findIdentityByTypeNext  K-g87UhrYQ8  -lSceSsl
CERT_STORE_findIdentityCertChainFirst  ULOVCAVPJE4  -lSceSsl
CERT_STORE_findIdentityCertChainNext  uS9P+bSWOC0  -lSceSsl
CERT_STORE_findPskByIdentity  k3RI-YRkW-M  -lSceSsl
CERT_STORE_releaseStore  AloU5nLupdU  -lSceSsl
CERT_STORE_traversePskListHead  gAHkf68L6+0  -lSceSsl
CERT_STORE_traversePskListNext  w2CtqF+x7og  -lSceSsl
CERT_validateCertificate  GTSbNvpE1fQ  -lSceSsl
CERT_validateCertificateWithConf  j6Wk8AtmVQM  -lSceSsl
CERT_VerifyCertificatePolicies  wdl-XapuxKU  -lSceSsl
CERT_VerifyCertificatePolicies2  BQah1z-QS-w  -lSceSsl
CERT_verifySignature  GPRMLcwyslw  -lSceSsl
CERT_VerifyValidityTime  CAgB8oEGwsY  -lSceSsl
CERT_VerifyValidityTime2  3wferxuMV6Y  -lSceSsl
CERT_VerifyValidityTimeWithConf  UO2a3+5CCCs  -lSceSsl
CRYPTO_initAsymmetricKey  PRWr3-ytpdg  -lSceSsl
CRYPTO_uninitAsymmetricKey  cW7VCIMCh9A  -lSceSsl
GC_createInstanceIDs  u+brAYVFGUs  -lSceSsl
getCertSigAlgo  pOmcRglskbI  -lSceSsl
MOCANA_freeMocana  uBqy-2-dQ-A  -lSceSsl
MOCANA_initMocana  U3NHH12yORo  -lSceSsl
RSA_verifySignature  pBwtarKd7eg  -lSceSsl
sceSslClose  viRXSHZYd0c  -lSceSsl
sceSslConnect  zXvd6iNyfgc  -lSceSsl
sceSslCreateSslConnection  P14ATpXc4J8  -lSceSsl
sceSslDeleteSslConnection  hwrHV6Pprk4  -lSceSsl
sceSslDisableOption  iLKz4+ukLqk  -lSceSsl
sceSslDisableOptionInternal  -WqxBRAUVM4  -lSceSsl
sceSslDisableOptionInternalInsecure  w1+L-27nYas  -lSceSsl
sceSslEnableOption  m-zPyAsIpco  -lSceSsl
sceSslEnableOptionInternal  g-zCwUKstEQ  -lSceSsl
sceSslFreeCaCerts  qIvLs0gYxi0  -lSceSsl
sceSslFreeCaList  +DzXseDVkeI  -lSceSsl
sceSslFreeSslCertName  RwXD8grHZHM  -lSceSsl
sceSslGetCaCerts  TDfQqO-gMbY  -lSceSsl
sceSslGetCaList  qOn+wm28wmA  -lSceSsl
sceSslGetIssuerName  7whYpYfHP74  -lSceSsl
sceSslGetMemoryPoolStats  -PoIzr3PEk0  -lSceSsl
sceSslGetNameEntryCount  R1ePzopYPYM  -lSceSsl
sceSslGetNameEntryInfo  7RBSTKGrmDA  -lSceSsl
sceSslGetNanoSSLModuleId  AzUipl-DpIw  -lSceSsl
sceSslGetNotAfter  xHpt6+2pGYk  -lSceSsl
sceSslGetNotBefore  Eo0S65Jy28Q  -lSceSsl
sceSslGetSerialNumber  DOwXL+FQMEY  -lSceSsl
sceSslGetSslError  0XcZknp7-Wc  -lSceSsl
sceSslGetSubjectName  dQReuBX9sD8  -lSceSsl
sceSslLoadCert  Ab7+DH+gYyM  -lSceSsl
sceSslLoadRootCACert  3-643mGVFJo  -lSceSsl
sceSslRecv  hi0veU3L2pU  -lSceSsl
sceSslSend  p5bM5PPufFY  -lSceSsl
sceSslSetSslVersion  bKaEtQnoUuQ  -lSceSsl
sceSslSetVerifyCallback  E4a-ahM57QQ  -lSceSsl
sceSslShowMemoryStat  lnHFrZV5zAY  -lSceSsl
sceSslTerm  0K1yQ6Lv-Yc  -lSceSsl
sceSslUnloadCert  UQ+3Qu7v3cA  -lSceSsl
SSL_acceptConnection  26lYor6xrR4  -lSceSsl
SSL_acceptConnectionCommon  iHBiYOSciqY  -lSceSsl
SSL_assignCertificateStore  budJurAYNHc  -lSceSsl
SSL_ASYNC_acceptConnection  dCRcdgdoIEI  -lSceSsl
SSL_ASYNC_closeConnection  KI5jhdvg2S8  -lSceSsl
SSL_ASYNC_connect  hk+NcQTQlqI  -lSceSsl
SSL_ASYNC_connectCommon  rKD5kXcvN0E  -lSceSsl
SSL_ASYNC_getRecvBuffer  Fxq5MuWRkSw  -lSceSsl
SSL_ASYNC_getSendBuffer  vCpt1jyL6C4  -lSceSsl
SSL_ASYNC_init  wZp1hBtjV1I  -lSceSsl
SSL_ASYNC_initServer  P+O-4XCIODs  -lSceSsl
SSL_ASYNC_recvMessage  GfDzwBDRl3M  -lSceSsl
SSL_ASYNC_recvMessage2  oM5w6Fb4TWM  -lSceSsl
SSL_ASYNC_sendMessage  dim5NDlc7Vs  -lSceSsl
SSL_ASYNC_sendMessagePending  Qq0o-+hobOI  -lSceSsl
SSL_ASYNC_start  y+ZFCsZYNME  -lSceSsl
SSL_closeConnection  5g9cNS3IFCk  -lSceSsl
SSL_connect  i9AvJK-l5Jk  -lSceLibreSSL
SSL_connectWithCfgParam  mgs+n71u35Y  -lSceSsl
SSL_enableCiphers  4hPwsDmVKZc  -lSceSsl
SSL_findConnectionInstance  yUd2ukhZLJI  -lSceSsl
SSL_getCipherInfo  J7LWSdYo0Zg  -lSceSsl
SSL_getClientRandom  kRb0lquIrj0  -lSceSsl
SSL_getClientSessionInfo  sSD8SHia8Zc  -lSceSsl
SSL_getCookie  eT7n5lcEYCc  -lSceSsl
SSL_getInstanceFromSocket  oP8eWQKmCVQ  -lSceSsl
SSL_getNextSessionId  2Irwf6Oqt4E  -lSceSsl
SSL_getServerRandom  s9qIeprVILk  -lSceSsl
SSL_getSessionCache  NRoSvM1VPm8  -lSceSsl
SSL_getSessionFlags  dHosoPLXaMw  -lSceSsl
SSL_getSessionInfo  7QgvTqUGFlU  -lSceSsl
SSL_getSessionStatus  ufoBDuHGOlM  -lSceSsl
SSL_getSocketId  EAoybreRrGU  -lSceSsl
SSL_getSSLTLSVersion  ElUzZAXIvY0  -lSceSsl
SSL_init  Wi9eDU54UCU  -lSceSsl
SSL_initiateRehandshake  BSqmh5B4KTg  -lSceSsl
SSL_initServerCert  xIFe7m4wqX4  -lSceSsl
SSL_ioctl  zlMZOG3VDYg  -lSceSsl
SSL_isSessionSSL  fje5RYUa+2g  -lSceSsl
SSL_lockSessionCacheMutex  IKENWUUd8bk  -lSceSsl
SSL_lookupAlert  n6-12LafAeA  -lSceSsl
SSL_negotiateConnection  H4Z3ShBNjSA  -lSceSsl
SSL_recv  9PTAJclcW50  -lSceSsl
SSL_recvPending  NrZz0ZgQrao  -lSceSsl
SSL_releaseTables  SHInb+l58Bs  -lSceSsl
SSL_retrieveServerNameList  f0MBRCQeOEg  -lSceSsl
SSL_rngFun  6J0PLGaYl0Y  -lSceSsl
SSL_send  MoaZ6-hDS-k  -lSceSsl
SSL_sendAlert  H02lfd0hCG0  -lSceSsl
SSL_sendPending  nXlhepw9ztI  -lSceSsl
SSL_setCookie  Bf0pzkQc6CU  -lSceSsl
SSL_setServerCert  dSP1n53RtVw  -lSceSsl
SSL_setServerNameList  kNIvrkD-XJk  -lSceSsl
SSL_setSessionFlags  pbTq-nEsN1w  -lSceSsl
SSL_shutdown  -UDxVMs9h9M  -lSceLibreSSL
SSL_sslSettings  nH9FVvfZhCs  -lSceSsl
SSL_validateCertParam  2Bd7UoCRhQ8  -lSceSsl
VLONG_freeVlongQueue  wcVuyTUr5ys  -lSceSsl
```

