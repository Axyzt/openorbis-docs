# orbis/Http.h

```c
#include <orbis/Http.h>
```

## Functions with a prototype (Http.h)

### sceHttpAbortRequest

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 13)
- Link flag: `-lSceHttp`
- NID: `hvG6GfBMXg8`

```c
int32_t sceHttpAbortRequest(int32_t reqId);
```

**Parameters**

1. `reqId` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpAddRequestHeader

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 21)
- Link flag: `-lSceHttp`
- NID: `EY28T2bkN7k`

```c
int32_t sceHttpAddRequestHeader(int32_t id, const char *name, const char *value, int32_t mode);
```

**Parameters**

1. `id` (`int32_t`)
2. `name` (`const char *`)
3. `value` (`const char *`)
4. `mode` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpCreateConnection

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 37)
- Link flag: `-lSceHttp`
- NID: `Kiwv9r4IZCc`

```c
int32_t sceHttpCreateConnection(int32_t tmplId, const char *serverName, const char *scheme, uint16_t port, int32_t isEnableKeepalive);
```

**Parameters**

1. `tmplId` (`int32_t`)
2. `serverName` (`const char *`)
3. `scheme` (`const char *`)
4. `port` (`uint16_t`)
5. `isEnableKeepalive` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpCreateConnectionWithURL

Creates a connection from a URL.

- Header: `orbis/Http.h` (line 39)
- Link flag: `-lSceHttp`
- NID: `qgxDBjorUxs`

```c
int32_t sceHttpCreateConnectionWithURL(int32_t templateId, const char *url, bool isKeepalive);
```

**Parameters**

1. `templateId` (`int32_t`): Template.
2. `url` (`const char *`): Full URL.
3. `isKeepalive` (`bool`): Keep the connection alive.

**Return value**: `int32_t` : Connection id, negative on error.

**Usage in the samples**

`samples/net_http/net_http/main.c:80`

```cpp

	tpl = sceHttpCreateTemplate(libhttpCtxId, HTTP_USER_AGENT, ORBIS_HTTP_VERSION_1_1, 1);
	if (tpl < 0) {
		printf("sceHttpCreateConnectionWithURL() error: 0x%08X\n", tpl);
		return HTTP_FAILED;
	}
```

`samples/net_http/net_http/main.c:89`

```cpp
		printf("sceHttpsSetSslCallback() error: 0x%08X\n", ret);
	}

	conn = sceHttpCreateConnectionWithURL(tpl, full_url, 1);
	if (conn < 0) {
		printf("sceHttpCreateConnectionWithURL() error: 0x%08X\n", conn);
		goto close_http;
```

+ `samples/net_http/net_http/main.c:91`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

**Guides**: network

### sceHttpCreateRequest

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 43)
- Link flag: `-lSceHttp`
- NID: `tsGVru3hCe8`

```c
int32_t sceHttpCreateRequest(int32_t connId, int32_t method, const char *path, uint64_t contentLength);
```

**Parameters**

1. `connId` (`int32_t`)
2. `method` (`int32_t`)
3. `path` (`const char *`)
4. `contentLength` (`uint64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpCreateRequest2

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 45)
- Link flag: `-lSceHttp`
- NID: `rGNm+FjIXKk`

```c
int32_t sceHttpCreateRequest2(int32_t connId, const char* method, const char *path, uint64_t contentLength);
```

**Parameters**

1. `connId` (`int32_t`)
2. `method` (`const char*`)
3. `path` (`const char *`)
4. `contentLength` (`uint64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpCreateRequestWithURL

Prepares a request on a connection.

- Header: `orbis/Http.h` (line 47)
- Link flag: `-lSceHttp`
- NID: `Aeu5wVKkF9w`

```c
int32_t sceHttpCreateRequestWithURL(int32_t conectId, int32_t method, const char *url, uint64_t contentLength);
```

**Parameters**

1. `conectId` (`int32_t`): Connection.
2. `method` (`int32_t`): Method, e.g. ORBIS_METHOD_GET.
3. `url` (`const char *`): Full URL.
4. `contentLength` (`uint64_t`): Request body size (0 for GET).

**Return value**: `int32_t` : Request id, negative on error.

**Usage in the samples**

`samples/net_http/net_http/main.c:95`

```cpp
		goto close_http;
	}

	req = sceHttpCreateRequestWithURL(conn, ORBIS_METHOD_GET, full_url, 0);
	if (req < 0) {
		printf("sceHttpCreateRequestWithURL() error: 0x%08X\n", req);
		goto close_http;
```

`samples/net_http/net_http/main.c:97`

```cpp

	req = sceHttpCreateRequestWithURL(conn, ORBIS_METHOD_GET, full_url, 0);
	if (req < 0) {
		printf("sceHttpCreateRequestWithURL() error: 0x%08X\n", req);
		goto close_http;
	}
```

+ `samples/net_http/net_http/main.c:104`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

**Guides**: network

### sceHttpCreateRequestWithURL2

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 49)
- Link flag: `-lSceHttp`
- NID: `Cnp77podkCU`

```c
int32_t sceHttpCreateRequestWithURL2(int32_t connId, const char* method, const char *url, uint64_t contentLength);
```

**Parameters**

1. `connId` (`int32_t`)
2. `method` (`const char*`)
3. `url` (`const char *`)
4. `contentLength` (`uint64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpCreateTemplate

Creates a connection template (user agent, version, proxy).

- Header: `orbis/Http.h` (line 51)
- Link flag: `-lSceHttp`
- NID: `0gYjPTR-6cY`

```c
int32_t sceHttpCreateTemplate(int32_t httpCtxId, const char*userAgent, int32_t httpVer, int32_t proxy);
```

**Parameters**

1. `httpCtxId` (`int32_t`): HTTP context.
2. `userAgent` (`const char*`): User-Agent string.
3. `httpVer` (`int32_t`): ORBIS_HTTP_VERSION_1_1.
4. `proxy` (`int32_t`): 1 in the sample (automatic configuration).

**Return value**: `int32_t` : Template id, negative on error.

**Usage in the samples**

`samples/net_http/net_http/main.c:78`

```cpp
	uint64_t contentLength;
	int32_t statusCode;

	tpl = sceHttpCreateTemplate(libhttpCtxId, HTTP_USER_AGENT, ORBIS_HTTP_VERSION_1_1, 1);
	if (tpl < 0) {
		printf("sceHttpCreateConnectionWithURL() error: 0x%08X\n", tpl);
		return HTTP_FAILED;
```


**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

**Guides**: network

### sceHttpDeleteConnection

Deletes a connection.

- Header: `orbis/Http.h` (line 67)
- Link flag: `-lSceHttp`
- NID: `P6A3ytpsiYc`

```c
int32_t sceHttpDeleteConnection(int32_t connId);
```

**Parameters**

1. `connId` (`int32_t`): Connection.

**Return value**: `int32_t`

**Usage in the samples**

`samples/net_http/net_http/main.c:181`

```cpp
	}

	if (conn > 0) {
		ret = sceHttpDeleteConnection(conn);
		if (ret < 0) {
			printf("sceHttpDeleteConnection() error: 0x%08X\n", ret);
		}
```

`samples/net_http/net_http/main.c:183`

```cpp
	if (conn > 0) {
		ret = sceHttpDeleteConnection(conn);
		if (ret < 0) {
			printf("sceHttpDeleteConnection() error: 0x%08X\n", ret);
		}
	}
```


**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpDeleteRequest

Deletes a request.

- Header: `orbis/Http.h` (line 69)
- Link flag: `-lSceHttp`
- NID: `qe7oZ+v4PWA`

```c
int32_t sceHttpDeleteRequest(int32_t reqId);
```

**Parameters**

1. `reqId` (`int32_t`): Request.

**Return value**: `int32_t`

**Usage in the samples**

`samples/net_http/net_http/main.c:174`

```cpp

close_http:
	if (req > 0) {
		ret = sceHttpDeleteRequest(req);
		if (ret < 0) {
			printf("sceHttpDeleteRequest() error: 0x%08X\n", ret);
		}
```

`samples/net_http/net_http/main.c:176`

```cpp
	if (req > 0) {
		ret = sceHttpDeleteRequest(req);
		if (ret < 0) {
			printf("sceHttpDeleteRequest() error: 0x%08X\n", ret);
		}
	}
```


**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpDeleteTemplate

Deletes a template.

- Header: `orbis/Http.h` (line 71)
- Link flag: `-lSceHttp`
- NID: `4I8vEpuEhZ8`

```c
int32_t sceHttpDeleteTemplate(int32_t templateId);
```

**Parameters**

1. `templateId` (`int32_t`): Template.

**Return value**: `int32_t`

**Usage in the samples**

`samples/net_http/net_http/main.c:188`

```cpp
	}

	if (tpl > 0) {
		ret = sceHttpDeleteTemplate(tpl);
		if (ret < 0) {
			printf("sceHttpDeleteTemplate() error: 0x%08X\n", ret);
		}
```

`samples/net_http/net_http/main.c:190`

```cpp
	if (tpl > 0) {
		ret = sceHttpDeleteTemplate(tpl);
		if (ret < 0) {
			printf("sceHttpDeleteTemplate() error: 0x%08X\n", ret);
		}
	}
```


**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpGetAllResponseHeaders

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 77)
- Link flag: `-lSceHttp`
- NID: `aCYPMSUIaP8`

```c
int32_t sceHttpGetAllResponseHeaders(int32_t reqId, char **header, size_t *headerSize);
```

**Parameters**

1. `reqId` (`int32_t`)
2. `header` (`char **`)
3. `headerSize` (`size_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpGetAuthEnabled

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 79)
- Link flag: `-lSceHttp`
- NID: `9m8EcOGzcIQ`

```c
int32_t sceHttpGetAuthEnabled(int32_t id, int32_t *isEnable);
```

**Parameters**

1. `id` (`int32_t`)
2. `isEnable` (`int32_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpGetAutoRedirect

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 81)
- Link flag: `-lSceHttp`
- NID: `mmLexUbtnfY`

```c
int32_t sceHttpGetAutoRedirect(int32_t id, int32_t *isEnable);
```

**Parameters**

1. `id` (`int32_t`)
2. `isEnable` (`int32_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpGetLastErrno

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 93)
- Link flag: `-lSceHttp`
- NID: `0onIrKx9NIE`

```c
int32_t sceHttpGetLastErrno(int32_t reqId, int32_t* errNum);
```

**Parameters**

1. `reqId` (`int32_t`)
2. `errNum` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpGetNonblock

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 97)
- Link flag: `-lSceHttp`
- NID: `Wq4RNB3snSQ`

```c
int32_t sceHttpGetNonblock(int32_t id, int32_t *isEnable);
```

**Parameters**

1. `id` (`int32_t`)
2. `isEnable` (`int32_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpGetResponseContentLength

Reads the announced response length.

- Header: `orbis/Http.h` (line 99)
- Link flag: `-lSceHttp`
- NID: `yuO2H2Uvnos`

```c
int32_t sceHttpGetResponseContentLength(int32_t reqId, int32_t *result, size_t *contentLength);
```

**Parameters**

1. `reqId` (`int32_t`): Request.
2. `result` (`int32_t *`): Output; ORBIS_HTTP_CONTENTLEN_EXIST when known.
3. `contentLength` (`size_t *`): Output: length.

**Return value**: `int32_t`

**Usage in the samples**

`samples/net_http/net_http/main.c:114`

```cpp
		goto close_http;
	}

	ret = sceHttpGetResponseContentLength(req, &contentLengthType, &contentLength);
	if (ret < 0) {
		printf("sceHttpGetContentLength() error: 0x%08X\n", ret);
		//goto close_http;
```


**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

**Guides**: network

### sceHttpGetStatusCode

Reads the HTTP status code.

- Header: `orbis/Http.h` (line 101)
- Link flag: `-lSceHttp`
- NID: `0a2TBNfE3BU`

```c
int32_t sceHttpGetStatusCode(int32_t reqId, int32_t *statusCode);
```

**Parameters**

1. `reqId` (`int32_t`): Request.
2. `statusCode` (`int32_t *`): Output (200, 404…).

**Return value**: `int32_t`

**Usage in the samples**

`samples/net_http/net_http/main.c:108`

```cpp
		goto close_http;
	}

	ret = sceHttpGetStatusCode(req, &statusCode);
	if (ret < 0) {
		printf("sceHttpGetStatusCode (%X)", ret);
		goto close_http;
```

`samples/net_http/net_http/main.c:110`

```cpp

	ret = sceHttpGetStatusCode(req, &statusCode);
	if (ret < 0) {
		printf("sceHttpGetStatusCode (%X)", ret);
		goto close_http;
	}
```


**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

**Guides**: network

### sceHttpInit

Initialises HTTP on top of a network pool and an SSL context.

- Header: `orbis/Http.h` (line 103)
- Link flag: `-lSceHttp`
- NID: `A9cVMUtEp4Y`

```c
int32_t sceHttpInit(int32_t memId, int32_t sslId, size_t poolSize);
```

**Parameters**

1. `memId` (`int32_t`): Result of sceNetPoolCreate.
2. `sslId` (`int32_t`): Result of sceSslInit.
3. `poolSize` (`size_t`): HTTP pool size.

**Return value**: `int32_t` : HTTP context, negative on error.

**Usage in the samples**

`samples/net_http/net_http/main.c:59`

```cpp
		libsslCtxId = ret;

		printf("sceHttp init");
		ret = sceHttpInit(libnetMemId, libsslCtxId, LIBHTTP_POOLSIZE);
		if (ret < 0) {
			printf("sceHttpInit() error: 0x%08X\n", ret);
			return HTTP_FAILED;
```

`samples/net_http/net_http/main.c:61`

```cpp
		printf("sceHttp init");
		ret = sceHttpInit(libnetMemId, libsslCtxId, LIBHTTP_POOLSIZE);
		if (ret < 0) {
			printf("sceHttpInit() error: 0x%08X\n", ret);
			return HTTP_FAILED;
		}
		libhttpCtxId = ret;
```


**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

**Guides**: network

### sceHttpReadData

Reads the response body in chunks.

- Header: `orbis/Http.h` (line 109)
- Link flag: `-lSceHttp`
- NID: `P5pdoykPYTk`

```c
int32_t sceHttpReadData(int32_t reqId, void *data, uint32_t size);
```

**Parameters**

1. `reqId` (`int32_t`): Request.
2. `data` (`void *`): Buffer.
3. `size` (`uint32_t`): Buffer size.

**Return value**: `int32_t` : Bytes read; 0 at end; negative on error.

**Usage in the samples**

`samples/net_http/net_http/main.c:147`

```cpp
		printf("Downloading...");

	while (1) {
		int read = sceHttpReadData(req, dl_buf, sizeof(dl_buf));
		if (read < 0)
			break;
```


**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

**Guides**: network

### sceHttpsDisableOption

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 117)
- Link flag: `-lSceHttp`
- NID: `mSQCxzWTwVI`

```c
int32_t sceHttpsDisableOption(int32_t id, uint32_t flags);
```

**Parameters**

1. `id` (`int32_t`)
2. `flags` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpsEnableOption

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 121)
- Link flag: `-lSceHttp`
- NID: `f42K37mm5RM`

```c
int32_t sceHttpsEnableOption(int32_t id, uint32_t flags);
```

**Parameters**

1. `id` (`int32_t`)
2. `flags` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpSendRequest

Sends the request, with an optional body.

- Header: `orbis/Http.h` (line 125)
- Link flag: `-lSceHttp`
- NID: `1e2BNwI-XzE`

```c
int32_t sceHttpSendRequest(int32_t reqId, const void *postData, size_t size);
```

**Parameters**

1. `reqId` (`int32_t`): Request.
2. `postData` (`const void *`): Body, or NULL.
3. `size` (`size_t`): Body size.

**Return value**: `int32_t` : Negative on error.

**Usage in the samples**

`samples/net_http/net_http/main.c:102`

```cpp
	}

	printf("Sending Request to '%s'\n", full_url);
	ret = sceHttpSendRequest(req, NULL, 0);
	if (ret < 0) {
		printf("sceHttpCreateRequestWithURL (%X)", ret);
		goto close_http;
```


**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

**Guides**: network

### sceHttpSetConnectTimeOut

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 137)
- Link flag: `-lSceHttp`
- NID: `0S9tTH0uqTU`

```c
int32_t sceHttpSetConnectTimeOut(int32_t id, uint32_t usec);
```

**Parameters**

1. `id` (`int32_t`)
2. `usec` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpSetRequestContentLength

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 175)
- Link flag: `-lSceHttp`
- NID: `PTiFIUxCpJc`

```c
int32_t sceHttpSetRequestContentLength(int32_t id, uint64_t contentLength);
```

**Parameters**

1. `id` (`int32_t`)
2. `contentLength` (`uint64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpSetResolveTimeOut

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 179)
- Link flag: `-lSceHttp`
- NID: `Tc-hAYDKtQc`

```c
int32_t sceHttpSetResolveTimeOut(int32_t id, uint32_t usec);
```

**Parameters**

1. `id` (`int32_t`)
2. `usec` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpSetSendTimeOut

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 183)
- Link flag: `-lSceHttp`
- NID: `xegFfZKBVlw`

```c
int32_t sceHttpSetSendTimeOut(int32_t id, uint32_t usec);
```

**Parameters**

1. `id` (`int32_t`)
2. `usec` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpsLoadCert

No written description: only the header declaration is known.

- Header: `orbis/Http.h` (line 191)
- Link flag: `-lSceHttp`
- NID: `DK+GoXCNT04`

```c
int32_t sceHttpsLoadCert(int32_t httpId, int32_t nbr, void* cert_list, void* cert, void* private_key);
```

**Parameters**

1. `httpId` (`int32_t`)
2. `nbr` (`int32_t`)
3. `cert_list` (`void*`)
4. `cert` (`void*`)
5. `private_key` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceHttpsSetSslCallback

Installs a certificate verification callback. The sample's one accepts everything: do not copy it.

- Header: `orbis/Http.h` (line 193)
- Link flag: `-lSceHttp`
- NID: `htyBOoWeS58`

```c
int32_t sceHttpsSetSslCallback(int32_t id, OrbisHttpsCallback cbfunc, void *userArg);
```

**Parameters**

1. `id` (`int32_t`): Template or request.
2. `cbfunc` (`OrbisHttpsCallback`): Callback.
3. `userArg` (`void *`): Data passed to the callback.

**Return value**: `int32_t`

**Usage in the samples**

`samples/net_http/net_http/main.c:84`

```cpp
		return HTTP_FAILED;
	}

	ret = sceHttpsSetSslCallback(tpl, skipSslCallback, NULL);
	if (ret < 0) {
		printf("sceHttpsSetSslCallback() error: 0x%08X\n", ret);
	}
```

`samples/net_http/net_http/main.c:86`

```cpp

	ret = sceHttpsSetSslCallback(tpl, skipSslCallback, NULL);
	if (ret < 0) {
		printf("sceHttpsSetSslCallback() error: 0x%08X\n", ret);
	}

	conn = sceHttpCreateConnectionWithURL(tpl, full_url, 1);
```


**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

### sceHttpTerm

Terminates the HTTP context.

- Header: `orbis/Http.h` (line 199)
- Link flag: `-lSceHttp`
- NID: `Ik-KpLTlf7Q`

```c
int32_t sceHttpTerm(int32_t httpCtxId);
```

**Parameters**

1. `httpCtxId` (`int32_t`): HTTP context.

**Return value**: `int32_t`

**Usage in the samples**

`samples/net_http/net_http/main.c:199`

```cpp

void http_end(void)
{
	sceHttpTerm(libhttpCtxId);
	sceSslTerm(libsslCtxId);
	sceNetPoolDestroy(libnetMemId);
}
```


**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

**Guides**: network

## Symbols without a prototype (declared void name(); parameters and return type unknown) (Http.h)

```text
sceHttpAbortRequestForce  JKl06ZIAl6A  -lSceHttp
sceHttpAbortWaitRequest  sWQiqKvYTVA  -lSceHttp
sceHttpAddCookie  mNan6QSnpeY  -lSceHttp
sceHttpAddRequestHeaderRaw  lGAjftanhFs  -lSceHttp
sceHttpAuthCacheExport  Y1DCjN-s2BA  -lSceHttp
sceHttpAuthCacheFlush  zzB0StvRab4  -lSceHttp
sceHttpAuthCacheImport  wF0KcxK20BE  -lSceHttp
sceHttpCookieExport  nOkViL17ZOo  -lSceHttp
sceHttpCookieFlush  seCvUt91WHY  -lSceHttp
sceHttpCookieImport  pFnXDxo3aog  -lSceHttp
sceHttpCreateEpoll  6381dWF+xsQ  -lSceHttp
sceHttpDbgGetConnectionStat  6gyx-I0Oob4  -lSceHttp
sceHttpDbgGetRequestStat  fzzBpJjm9Kw  -lSceHttp
sceHttpDbgSetPrintf  VmqSnjZ5mE4  -lSceHttp
sceHttpDbgShowConnectionStat  KJtUHtp6y0U  -lSceHttp
sceHttpDbgShowMemoryPoolStat  oEuPssSYskA  -lSceHttp
sceHttpDbgShowRequestStat  L2gM3qptqHs  -lSceHttp
sceHttpDbgShowStat  pxBsD-X9eH0  -lSceHttp
sceHttpDestroyEpoll  wYhXVfS2Et4  -lSceHttp
sceHttpGetAcceptEncodingGZIPEnabled  1rpZqxdMRwQ  -lSceHttp
sceHttpGetCookie  +G+UsJpeXPc  -lSceHttp
sceHttpGetCookieEnabled  iSZjWw1TGiA  -lSceHttp
sceHttpGetCookieStats  xkymWiGdMiI  -lSceHttp
sceHttpGetEpoll  7j9VcwnrZo4  -lSceHttp
sceHttpGetEpollId  IQOP6McWJcY  -lSceHttp
sceHttpGetMemoryPoolStats  16sMmVuOvgU  -lSceHttp
sceHttpParseResponseHeader  hPTXo3bICzI  -lSceHttp
sceHttpParseStatusLine  Qq8SfuJJJqE  -lSceHttp
sceHttpRedirectCacheFlush  u05NnI+P+KY  -lSceHttp
sceHttpRemoveRequestHeader  zNGh-zoQTD0  -lSceHttp
sceHttpRequestGetAllHeaders  4fgkfVeVsGU  -lSceHttp
sceHttpsDisableOptionPrivate  zJYi5br6ZiQ  -lSceHttp
sceHttpsEnableOptionPrivate  I4+4hKttt1w  -lSceHttp
sceHttpSetAcceptEncodingGZIPEnabled  HRX1iyDoKR8  -lSceHttp
sceHttpSetAuthEnabled  qFg2SuyTJJY  -lSceHttp
sceHttpSetAuthInfoCallback  jf4TB2nUO40  -lSceHttp
sceHttpSetAutoRedirect  T-mGo9f3Pu4  -lSceHttp
sceHttpSetChunkedTransferEnabled  PDxS48xGQLs  -lSceHttp
sceHttpSetCookieEnabled  XNUoD2B9a6A  -lSceHttp
sceHttpSetCookieMaxNum  pM--+kIeW-8  -lSceHttp
sceHttpSetCookieMaxNumPerDomain  Kp6juCJUJGQ  -lSceHttp
sceHttpSetCookieMaxSize  7Y4364GBras  -lSceHttp
sceHttpSetCookieRecvCallback  Kh6bS2HQKbo  -lSceHttp
sceHttpSetCookieSendCallback  GnVDzYfy-KI  -lSceHttp
sceHttpSetCookieTotalMaxSize  pHc3bxUzivU  -lSceHttp
sceHttpSetDefaultAcceptEncodingGZIPEnabled  8kzIXsRy1bY  -lSceHttp
sceHttpSetEpoll  -xm7kZQNpHI  -lSceHttp
sceHttpSetEpollId  LG1YW1Uhkgo  -lSceHttp
sceHttpSetInflateGZIPEnabled  i9mhafzkEi8  -lSceHttp
sceHttpSetNonblock  s2-NPIvz+iA  -lSceHttp
sceHttpSetPolicyOption  gZ9TpeFQ7Gk  -lSceHttp
sceHttpSetPriorityOption  2NeZnMEP3-0  -lSceHttp
sceHttpSetProxy  i+quCZCL+D8  -lSceHttp
sceHttpSetRecvBlockSize  mMcB2XIDoV4  -lSceHttp
sceHttpSetRecvTimeOut  yigr4V0-HTM  -lSceHttp
sceHttpSetRedirectCallback  h9wmFZX4i-4  -lSceHttp
sceHttpSetResolveRetry  K1d1LqZRQHQ  -lSceHttp
sceHttpSetResponseHeaderMaxSize  a4VsZ4oqn68  -lSceHttp
sceHttpsFreeCaList  7WcNoAI9Zcw  -lSceHttp
sceHttpsGetCaList  gcUjwU3fa0M  -lSceHttp
sceHttpsGetSslError  JBN6N-EY+3M  -lSceHttp
sceHttpsSetSslVersion  U5ExQGyyx9s  -lSceHttp
sceHttpsUnloadCert  zXqcE0fizz0  -lSceHttp
sceHttpTryGetNonblock  V-noPEjSB8c  -lSceHttp
sceHttpTrySetNonblock  fmOs6MzCRqk  -lSceHttp
sceHttpUnsetEpoll  59tL1AQBb8U  -lSceHttp
sceHttpUriBuild  5LZA+KPISVA  -lSceHttp
sceHttpUriCopy  CR-l-yI-o7o  -lSceHttp
sceHttpUriEscape  YuOW3dDAKYc  -lSceHttp
sceHttpUriMerge  3lgQ5Qk42ok  -lSceHttp
sceHttpUriParse  IWalAn-guFs  -lSceHttp
sceHttpUriSweepPath  mUU363n4yc0  -lSceHttp
sceHttpUriUnescape  thTS+57zoLM  -lSceHttp
sceHttpWaitRequest  qISjDHrxONc  -lSceHttp
```

