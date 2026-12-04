# orbis/Net.h

```c
#include <orbis/Net.h>
```

## Functions with a prototype (Net.h)

### sceNetAccept

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 13)
- Link flag: `-lSceNet`
- NID: `PIWqhn9oSxc`

```c
OrbisNetId sceNetAccept(OrbisNetId, OrbisNetSockaddr*, OrbisNetSocklen_t*);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`OrbisNetSockaddr*`)
3. `unnamed` (`OrbisNetSocklen_t*`)

**Return value**: `OrbisNetId`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceNetBind

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 29)
- Link flag: `-lSceNet`
- NID: `bErx49PgxyY`

```c
int32_t sceNetBind(OrbisNetId, const OrbisNetSockaddr*, OrbisNetSocklen_t);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`const OrbisNetSockaddr*`)
3. `unnamed` (`OrbisNetSocklen_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetConnect

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 149)
- Link flag: `-lSceNet`
- NID: `OXXX4mUk3uk`

```c
int32_t sceNetConnect(OrbisNetId, const OrbisNetSockaddr*, OrbisNetSocklen_t);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`const OrbisNetSockaddr*`)
3. `unnamed` (`OrbisNetSocklen_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetEtherNtostr

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 189)
- Link flag: `-lSceNet`
- NID: `v6M4txecCuo`

```c
int32_t sceNetEtherNtostr(unsigned char* macAddr, char* out, int32_t length);
```

**Parameters**

1. `macAddr` (`unsigned char*`)
2. `out` (`char*`)
3. `length` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 3445b76, 07bd286, 4250bf6

### sceNetGetDnsInfo

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 205)
- Link flag: `-lSceNet`
- NID: `nCL0NyZsd5A`

```c
int32_t sceNetGetDnsInfo(OrbisNetDnsInfo* info, int32_t flags);
```

**Parameters**

1. `info` (`OrbisNetDnsInfo*`)
2. `flags` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 68ed881, 92cef25, 4250bf6

### sceNetGetIfList

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 207)
- Link flag: `-lSceNet`
- NID: `HoV-GJyx7YY`

```c
int32_t sceNetGetIfList(enum OrbisNetIfName ifName_num, struct OrbisNetIfEntry* out, int32_t unk);
```

**Parameters**

1. `ifName_num` (`enum OrbisNetIfName`)
2. `out` (`struct OrbisNetIfEntry*`)
3. `unk` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, cb40e46, 3445b76, 07bd286, 4250bf6

### sceNetGetMacAddress

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 215)
- Link flag: `-lSceNet`
- NID: `6Oc0bLsIYe0`

```c
int32_t sceNetGetMacAddress(OrbisNetEtherAddr* mac_address, int32_t len);
```

**Parameters**

1. `mac_address` (`OrbisNetEtherAddr*`)
2. `len` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 3445b76, 07bd286, 4250bf6

### sceNetGetpeername

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 221)
- Link flag: `-lSceNet`
- NID: `TCkRD0DWNLg`

```c
int32_t sceNetGetpeername(OrbisNetId, OrbisNetSockaddr*, OrbisNetSocklen_t*);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`OrbisNetSockaddr*`)
3. `unnamed` (`OrbisNetSocklen_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetGetsockname

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 231)
- Link flag: `-lSceNet`
- NID: `hoOAofhhRvE`

```c
int32_t sceNetGetsockname(OrbisNetId, OrbisNetSockaddr*, OrbisNetSocklen_t*);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`OrbisNetSockaddr*`)
3. `unnamed` (`OrbisNetSocklen_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetGetsockopt

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 233)
- Link flag: `-lSceNet`
- NID: `xphrZusl78E`

```c
int32_t sceNetGetsockopt(OrbisNetId, int32_t, int32_t, void*, OrbisNetSocklen_t*);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`void*`)
5. `unnamed` (`OrbisNetSocklen_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetHtonl

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 239)
- Link flag: `-lSceNet`
- NID: `9T2pDF2Ryqg`

```c
uint32_t sceNetHtonl(uint32_t);
```

**Parameters**

1. `unnamed` (`uint32_t`)

**Return value**: `uint32_t`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceNetHtonll

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 241)
- Link flag: `-lSceNet`
- NID: `3CHi1K1wsCQ`

```c
uint64_t sceNetHtonll(uint64_t);
```

**Parameters**

1. `unnamed` (`uint64_t`)

**Return value**: `uint64_t`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceNetHtons

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 243)
- Link flag: `-lSceNet`
- NID: `iWQWrwiSt8A`

```c
uint16_t sceNetHtons(uint16_t);
```

**Parameters**

1. `unnamed` (`uint16_t`)

**Return value**: `uint16_t`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceNetInetPton

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 247)
- Link flag: `-lSceNet`
- NID: `8Kcp5d-q1Uo`

```c
int32_t sceNetInetPton(int32_t, const char*, void*);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`const char*`)
3. `unnamed` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetInit

Initialises Sony's network library. The networking sample uses musl BSD sockets without it.

- Header: `orbis/Net.h` (line 251)
- Link flag: `-lSceNet`
- NID: `Nlev7Lg8k3A`

```c
int32_t sceNetInit();
```

**Return value**: `int32_t`

**Usage in the samples**

`samples/net_http/net_http/main.c:42`

```cpp
	if (libnetMemId == 0 || libhttpCtxId == 0)
	{
		printf("sceNet init");
		ret = sceNetInit();
		ret = sceNetPoolCreate("netPool", NET_POOLSIZE, 0);
		if (ret < 0) {
			printf("sceNetPoolCreate() error: 0x%08X\n", ret);
```


**Commits that changed the declaration**: b48ec8d, a8e5842, 07bd286, 4250bf6

**Guides**: network

### sceNetListen

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 255)
- Link flag: `-lSceNet`
- NID: `kOj1HiAGE54`

```c
int32_t sceNetListen(OrbisNetId, int);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetNtohl

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 261)
- Link flag: `-lSceNet`
- NID: `pQGpHYopAIY`

```c
uint32_t sceNetNtohl(uint32_t);
```

**Parameters**

1. `unnamed` (`uint32_t`)

**Return value**: `uint32_t`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceNetNtohll

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 263)
- Link flag: `-lSceNet`
- NID: `tOrRi-v3AOM`

```c
uint64_t sceNetNtohll(uint64_t);
```

**Parameters**

1. `unnamed` (`uint64_t`)

**Return value**: `uint64_t`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceNetNtohs

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 265)
- Link flag: `-lSceNet`
- NID: `Rbvt+5Y2iEw`

```c
uint16_t sceNetNtohs(uint16_t);
```

**Parameters**

1. `unnamed` (`uint16_t`)

**Return value**: `uint16_t`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceNetPoolCreate

Creates a network memory pool, used by SSL and HTTP.

- Header: `orbis/Net.h` (line 267)
- Link flag: `-lSceNet`
- NID: `dgJBaeJnGpo`

```c
int32_t sceNetPoolCreate(const char *name, int32_t size, int32_t flags);
```

**Parameters**

1. `name` (`const char *`): Pool name.
2. `size` (`int32_t`): Size in bytes (4 KiB in the sample).
3. `flags` (`int32_t`): 0.

**Return value**: `int32_t` : Pool id, negative on error.

**Usage in the samples**

`samples/net_http/net_http/main.c:43`

```cpp
	{
		printf("sceNet init");
		ret = sceNetInit();
		ret = sceNetPoolCreate("netPool", NET_POOLSIZE, 0);
		if (ret < 0) {
			printf("sceNetPoolCreate() error: 0x%08X\n", ret);
			return HTTP_FAILED;
```

`samples/net_http/net_http/main.c:45`

```cpp
		ret = sceNetInit();
		ret = sceNetPoolCreate("netPool", NET_POOLSIZE, 0);
		if (ret < 0) {
			printf("sceNetPoolCreate() error: 0x%08X\n", ret);
			return HTTP_FAILED;
		}
		libnetMemId = ret;
```


**Commits that changed the declaration**: b48ec8d, c9d905d, 07bd286, 4250bf6

**Guides**: network

### sceNetPoolDestroy

Destroys a network pool.

- Header: `orbis/Net.h` (line 269)
- Link flag: `-lSceNet`
- NID: `K7RlrTkI-mw`

```c
void sceNetPoolDestroy(int32_t);
```

**Parameters**

1. `memId` (`int32_t`): Pool id.

**Return value**: `void`

**Usage in the samples**

`samples/net_http/net_http/main.c:201`

```cpp
{
	sceHttpTerm(libhttpCtxId);
	sceSslTerm(libsslCtxId);
	sceNetPoolDestroy(libnetMemId);
}
```


**Commits that changed the declaration**: b48ec8d, 9b11603, 07bd286, 4250bf6

**Guides**: network

### sceNetRecv

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 275)
- Link flag: `-lSceNet`
- NID: `9wO9XrMsNhc`

```c
int32_t sceNetRecv(OrbisNetId, void*, size_t, int);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`void*`)
3. `unnamed` (`size_t`)
4. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetRecvfrom

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 277)
- Link flag: `-lSceNet`
- NID: `304ooNZxWDY`

```c
int32_t sceNetRecvfrom(OrbisNetId, void*, size_t, int32_t, OrbisNetSockaddr*, OrbisNetSocklen_t*);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`void*`)
3. `unnamed` (`size_t`)
4. `unnamed` (`int32_t`)
5. `unnamed` (`OrbisNetSockaddr*`)
6. `unnamed` (`OrbisNetSocklen_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetRecvmsg

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 279)
- Link flag: `-lSceNet`
- NID: `wvuUDv0jrMI`

```c
int32_t sceNetRecvmsg(OrbisNetId, OrbisNetMsghdr*, int);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`OrbisNetMsghdr*`)
3. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetResolverAbort

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 281)
- Link flag: `-lSceNet`
- NID: `AzqoBha7js4`

```c
int32_t sceNetResolverAbort(OrbisNetId, int32_t flags);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `flags` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 9b11603, 07bd286, 4250bf6

### sceNetResolverCreate

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 283)
- Link flag: `-lSceNet`
- NID: `C4UgDHHPvdw`

```c
OrbisNetId sceNetResolverCreate(const char *name, int32_t memid, int32_t flags);
```

**Parameters**

1. `name` (`const char *`)
2. `memid` (`int32_t`)
3. `flags` (`int32_t`)

**Return value**: `OrbisNetId`

**Commits that changed the declaration**: b48ec8d, 9b11603, 07bd286, 4250bf6

### sceNetResolverDestroy

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 285)
- Link flag: `-lSceNet`
- NID: `kJlYH5uMAWI`

```c
int32_t sceNetResolverDestroy(OrbisNetId);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 9b11603, 07bd286, 4250bf6

### sceNetResolverStartNtoa

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 293)
- Link flag: `-lSceNet`
- NID: `Nd91WaWmG2w`

```c
int32_t sceNetResolverStartNtoa(OrbisNetId rid, const char *hostname, OrbisNetInAddr *addr, int32_t timeout, int32_t retry, int32_t flags);
```

**Parameters**

1. `rid` (`OrbisNetId`)
2. `hostname` (`const char *`)
3. `addr` (`OrbisNetInAddr *`)
4. `timeout` (`int32_t`)
5. `retry` (`int32_t`)
6. `flags` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 9b11603, 07bd286, 4250bf6

### sceNetSend

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 301)
- Link flag: `-lSceNet`
- NID: `beRjXBn-z+o`

```c
int32_t sceNetSend(OrbisNetId, const void*, size_t, int);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`const void*`)
3. `unnamed` (`size_t`)
4. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetSendmsg

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 303)
- Link flag: `-lSceNet`
- NID: `2eKbgcboJso`

```c
int32_t sceNetSendmsg(OrbisNetId, const OrbisNetMsghdr*, int);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`const OrbisNetMsghdr*`)
3. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetSendto

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 305)
- Link flag: `-lSceNet`
- NID: `gvD1greCu0A`

```c
int32_t sceNetSendto(OrbisNetId, const void*, size_t, int32_t, const OrbisNetSockaddr*, OrbisNetSocklen_t);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`const void*`)
3. `unnamed` (`size_t`)
4. `unnamed` (`int32_t`)
5. `unnamed` (`const OrbisNetSockaddr*`)
6. `unnamed` (`OrbisNetSocklen_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetSetsockopt

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 311)
- Link flag: `-lSceNet`
- NID: `2mKX2Spso7I`

```c
int32_t sceNetSetsockopt(OrbisNetId, int32_t, int32_t, const void*, OrbisNetSocklen_t);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`const void*`)
5. `unnamed` (`OrbisNetSocklen_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetShutdown

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 331)
- Link flag: `-lSceNet`
- NID: `TSM6whtekok`

```c
int32_t sceNetShutdown(OrbisNetId, int);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetSocket

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 333)
- Link flag: `-lSceNet`
- NID: `Q4qBuN-c0ZM`

```c
OrbisNetId sceNetSocket(const char *, int32_t, int32_t, int);
```

**Parameters**

1. `unnamed` (`const char *`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`int`)

**Return value**: `OrbisNetId`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetSocketAbort

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 335)
- Link flag: `-lSceNet`
- NID: `zJGf8xjFnQE`

```c
int32_t sceNetSocketAbort(OrbisNetId, int);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceNetSocketClose

No written description: only the header declaration is known.

- Header: `orbis/Net.h` (line 337)
- Link flag: `-lSceNet`
- NID: `45ggEzakPJQ`

```c
int32_t sceNetSocketClose(OrbisNetId);
```

**Parameters**

1. `unnamed` (`OrbisNetId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

## Symbols without a prototype (declared void name(); parameters and return type unknown) (Net.h)

```text
sceNetAllocateAllRouteInfo  PcdLABhYga4  -lSceNet
sceNetBandwidthControlGetDefaultParam  c8IRpl4L74I  -lSceNet
sceNetBandwidthControlGetIfParam  b9Ft65tqvLk  -lSceNet
sceNetBandwidthControlGetPolicy  PDkapOwggRw  -lSceNet
sceNetBandwidthControlSetDefaultParam  P4zZXE7bpsA  -lSceNet
sceNetBandwidthControlSetIfParam  g4DKkzV2qC4  -lSceNet
sceNetBandwidthControlSetPolicy  7Z1hhsEmkQU  -lSceNet
sceNetClearDnsCache  eyLyLJrdEOU  -lSceNet
sceNetConfigAddArp  Ea2NaVMQNO8  -lSceNet
sceNetConfigAddIfaddr  ge7g15Sqhks  -lSceNet
sceNetConfigAddMRoute  FDHr4Iz7dQU  -lSceNet
sceNetConfigAddRoute  Cyjl1yzi1qY  -lSceNet
sceNetConfigAddRoute6  Bu+L5r1lKRg  -lSceNet
sceNetConfigCleanUpAllInterfaces  MzA1YrRE6rA  -lSceNet
sceNetConfigDelArp  HJt+4x-CnY0  -lSceNet
sceNetConfigDelDefaultRoute  RuVwHEW6dM4  -lSceNet
sceNetConfigDelDefaultRoute6  UMlVCy7RX1s  -lSceNet
sceNetConfigDelIfaddr  0239JNsI6PE  -lSceNet
sceNetConfigDelIfaddr6  hvCXMwd45oc  -lSceNet
sceNetConfigDelMRoute  5Yl1uuh5i-A  -lSceNet
sceNetConfigDelRoute  QO7+2E3cD-U  -lSceNet
sceNetConfigDelRoute6  4wDGvfhmkmk  -lSceNet
sceNetConfigDownInterface  3WzWV86AJ3w  -lSceNet
sceNetConfigEtherGetLinkMode  mOUkgTaSkJU  -lSceNet
sceNetConfigEtherPostPlugInOutEvent  pF3Vy1iZ5bs  -lSceNet
sceNetConfigEtherSetLinkMode  QltDK6wWqF0  -lSceNet
sceNetConfigFlushRoute  18KNgSvYx+Y  -lSceNet
sceNetConfigGetDefaultRoute  lFJb+BlPK1c  -lSceNet
sceNetConfigGetDefaultRoute6  mCLdiNIKtW0  -lSceNet
sceNetConfigGetIfaddr  ejwa0hWWhDs  -lSceNet
sceNetConfigGetIfaddr6  FU6NK4RHQVE  -lSceNet
sceNetConfigRoutingShowRoutingConfig  vbZLomImmEE  -lSceNet
sceNetConfigRoutingShowtCtlVar  a6sS6iSE0IA  -lSceNet
sceNetConfigRoutingStart  eszLdtIMfQE  -lSceNet
sceNetConfigRoutingStop  toi8xxcSfJ0  -lSceNet
sceNetConfigSetDefaultRoute  EAl7xvi7nXg  -lSceNet
sceNetConfigSetDefaultRoute6  4zLOHbt3UFk  -lSceNet
sceNetConfigSetDefaultScope  yaVAdLDxUj0  -lSceNet
sceNetConfigSetIfaddr  8Kh+1eidI3c  -lSceNet
sceNetConfigSetIfaddr6  QJbV3vfBQ8Q  -lSceNet
sceNetConfigSetIfmtu  s31rYkpIMMQ  -lSceNet
sceNetConfigUpInterface  oGEBX0eXGFs  -lSceNet
sceNetConfigWlanAdhocClearWakeOnWlan  6A6EweB3Dto  -lSceNet
sceNetConfigWlanAdhocCreate  ZLdJyQJUMkM  -lSceNet
sceNetConfigWlanAdhocGetWakeOnWlanInfo  Yr3UeApLWTY  -lSceNet
sceNetConfigWlanAdhocJoin  Xma8yHmV+TQ  -lSceNet
sceNetConfigWlanAdhocLeave  K4o48GTNbSc  -lSceNet
sceNetConfigWlanAdhocPspEmuClearWakeOnWlan  ZvKgNrrLCCQ  -lSceNet
sceNetConfigWlanAdhocPspEmuGetWakeOnWlanInfo  1j4DZ5dXbeQ  -lSceNet
sceNetConfigWlanAdhocPspEmuSetWakeOnWlan  C-+JPjaEhdA  -lSceNet
sceNetConfigWlanAdhocScanJoin  7xYdUWg1WdY  -lSceNet
sceNetConfigWlanAdhocSetExtInfoElement  Q7ee2Uav5f8  -lSceNet
sceNetConfigWlanAdhocSetWakeOnWlan  xaOTiuxIQNY  -lSceNet
sceNetConfigWlanApStart  QlRJWya+dtE  -lSceNet
sceNetConfigWlanApStop  6uYcvVjH7Ms  -lSceNet
sceNetConfigWlanBackgroundScanQuery  MDbg-oAj8Aw  -lSceNet
sceNetConfigWlanBackgroundScanStart  cMA8f6jI6s0  -lSceNet
sceNetConfigWlanBackgroundScanStop  3T5aIe-7L84  -lSceNet
sceNetConfigWlanDiagGetDeviceInfo  +3KMyS93TOs  -lSceNet
sceNetConfigWlanDiagSetAntenna  9oiOWQ5FMws  -lSceNet
sceNetConfigWlanGetDeviceConfig  PNDDxnqqtk4  -lSceNet
sceNetConfigWlanInfraGetRssiInfo  Pkx0lwWVzmQ  -lSceNet
sceNetConfigWlanInfraLeave  IkBCxG+o4Nk  -lSceNet
sceNetConfigWlanInfraScanJoin  273-I-zD8+8  -lSceNet
sceNetConfigWlanScan  -Mi5hNiWC4c  -lSceNet
sceNetConfigWlanSetDeviceConfig  U1q6DrPbY6k  -lSceNet
sceNetControl  lDTIbqNs0ps  -lSceNet
sceNetDhcpdStart  Q6T-zIblNqk  -lSceNet
sceNetDhcpdStop  xwWm8jzrpeM  -lSceNet
sceNetDhcpGetAutoipInfo  KhQxhlEslo0  -lSceNet
sceNetDhcpGetInfo  ix4LWXd12F0  -lSceNet
sceNetDhcpGetInfoEx  DrZuCQDnm3w  -lSceNet
sceNetDhcpStart  Wzv6dngR-DQ  -lSceNet
sceNetDhcpStop  6AN7OlSMWk0  -lSceNet
sceNetDumpAbort  +ezgWao0wo8  -lSceNet
sceNetDumpCreate  bghgkeLKq1Q  -lSceNet
sceNetDumpDestroy  xZ54Il-u1vs  -lSceNet
sceNetDumpRead  YWTpt45PxbI  -lSceNet
sceNetDuplicateIpStart  TwjkDIPdZ1Q  -lSceNet
sceNetEpollAbort  w21YgGGNtBk  -lSceNet
sceNetEpollControl  ZVw46bsasAk  -lSceNet
sceNetEpollCreate  SF47kB2MNTo  -lSceNet
sceNetEpollDestroy  Inp1lfL+Jdw  -lSceNet
sceNetEpollWait  drjIbDbA7UQ  -lSceNet
sceNetErrnoLoc  HQOwnfMGipQ  -lSceNet
sceNetEtherStrton  b-bFZvNV59I  -lSceNet
sceNetEventCallbackCreate  cWGGXoeZUzA  -lSceNet
sceNetEventCallbackDestroy  jzP0MoZpYnI  -lSceNet
sceNetEventCallbackGetError  tB3BB8AsrjU  -lSceNet
sceNetEventCallbackWaitCB  5isaotjMWlA  -lSceNet
sceNetFreeAllRouteInfo  2ee14ktE1lw  -lSceNet
sceNetGetArpInfo  q8j9OSdnN1Y  -lSceNet
sceNetGetIfListOnce  ahiOMqoYYMc  -lSceNet
sceNetGetIfName  0MT2l3uIX7c  -lSceNet
sceNetGetIfnameNumList  5lrSEHdqyos  -lSceNet
sceNetGetMemoryPoolStats  rMyh97BU5pY  -lSceNet
sceNetGetNameToIndex  +S-2-jlpaBo  -lSceNet
sceNetGetRandom  G3O2j9f5z00  -lSceNet
sceNetGetRouteInfo  6Nx1hIQL9h8  -lSceNet
sceNetGetSockInfo  hLuXdjHnhiI  -lSceNet
sceNetGetSockInfo6  Cidi9Y65mP8  -lSceNet
sceNetGetStatisticsInfo  GA5ZDaLtUBE  -lSceNet
sceNetGetSystemTime  p2vxsE2U3RQ  -lSceNet
sceNetInetNtop  9vA2aW+CHuA  -lSceNet
sceNetInetPtonEx  Xn2TA2QhxHc  -lSceNet
sceNetIoctl  ghqRRVQxqKo  -lSceNet
sceNetMemoryAllocate  HKIa-WH0AZ4  -lSceNet
sceNetMemoryFree  221fvqVs+sQ  -lSceNet
sceNetPppoeStart  QGOqGPnk5a4  -lSceNet
sceNetPppoeStop  FIV95WE1EuE  -lSceNet
sceNetResolverGetError  J5i3hiLJMPk  -lSceNet
sceNetResolverStartAton  Apb4YDxKsRI  -lSceNet
sceNetResolverStartAton6  zvzWA5IZMsg  -lSceNet
sceNetResolverStartNtoa6  zl35YNs9jnI  -lSceNet
sceNetResolverStartNtoaMultipleRecords  RCCY01Xd+58  -lSceNet
sceNetResolverStartNtoaMultipleRecordsEx  sT4nBQKUPqM  -lSceNet
sceNetSetDnsInfo  B-M6KjO8-+w  -lSceNet
sceNetSetDnsInfoToKernel  8s+T0bJeyLQ  -lSceNet
sceNetShowIfconfig  k1V1djYpk7k  -lSceNet
sceNetShowIfconfigWithMemory  E8dTcvQw3hg  -lSceNet
sceNetShowNetstat  WxislcDAW5I  -lSceNet
sceNetShowNetstatWithMemory  H5WHYRfDkR0  -lSceNet
sceNetShowPolicy  tk0p0JmiBkM  -lSceNet
sceNetShowPolicyWithMemory  dbrSNEuZfXI  -lSceNet
sceNetShowRoute  cEMX1VcPpQ8  -lSceNet
sceNetShowRoute6  fCa7-ihdRdc  -lSceNet
sceNetShowRouteWithMemory  0-XSSp1kEFM  -lSceNet
sceNetSyncCreate  6AJE2jKg-c0  -lSceNet
sceNetSyncDestroy  atGfzCaXMak  -lSceNet
sceNetSyncGet  sAleh-BoxLA  -lSceNet
sceNetSyncSignal  Z-8Jda650Vk  -lSceNet
sceNetSyncWait  NP5gxDeYhIM  -lSceNet
sceNetSysctl  3zRdT3O2Kxo  -lSceNet
sceNetTerm  cTGkc6-TBlI  -lSceNet
sceNetThreadCreate  j-Op3ibRJaQ  -lSceNet
sceNetThreadExit  KirVfZbqniw  -lSceNet
sceNetThreadJoin  pRbEzaV30qI  -lSceNet
sceNetUsleep  bjrzRLFali0  -lSceNet
```

