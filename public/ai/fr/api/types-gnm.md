# orbis/_types/gnm.h

```c
#include <orbis/_types/gnm.h>
```

## Types (_types/gnm.h)

```c
typedef union {
	struct {
		uint32_t predication : 1;
		uint32_t _unused : 28;
		uint32_t rendertargetsliceoffset : 3;
	};
	uint32_t asuint;
} OrbisGnmDrawFlags;
```

