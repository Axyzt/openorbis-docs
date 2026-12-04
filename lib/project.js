// Génération d'un projet à partir du Makefile de l'exemple hello_world (GPLv3).
export const MODULES = [
  { id: 'pad', label: 'DualShock 4 (Pad)', libs: ['ScePad', 'SceUserService'], includes: ['orbis/Pad.h', 'orbis/UserService.h'], user: true,
    init: ['scePadInit();', 'int pad = scePadOpen(userID, 0, 0, NULL);', 'printf("pad = %d\\n", pad);'] },
  { id: 'user', label: 'UserService', libs: ['SceUserService'], includes: ['orbis/UserService.h'], user: true,
    init: ['char name[32] = { 0 };', 'sceUserServiceGetUserName(userID, name, sizeof(name) - 1);', 'printf("user: %s\\n", name);'] },
  { id: 'audio', label: 'AudioOut', libs: ['SceAudioOut', 'SceUserService'], includes: ['orbis/AudioOut.h', 'orbis/UserService.h'],
    init: ['sceAudioOutInit();', 'int audio = sceAudioOutOpen(ORBIS_USER_SERVICE_USER_ID_SYSTEM, ORBIS_AUDIO_OUT_PORT_TYPE_MAIN, 0, 256, 48000, ORBIS_AUDIO_OUT_PARAM_FORMAT_S16_STEREO);', 'printf("audio = %d\\n", audio);'] },
  { id: 'keyboard', label: 'USB keyboard', libs: ['SceKeyboard', 'SceSysmodule', 'SceUserService'], includes: ['orbis/Keyboard.h', 'orbis/Sysmodule.h', 'orbis/UserService.h'], user: true,
    init: ['sceSysmoduleLoadModule(ORBIS_SYSMODULE_KEYBOARD);', 'sceKeyboardInit();', 'int keyboard = sceKeyboardOpen(userID, 0, 0, NULL);', 'printf("keyboard = %d\\n", keyboard);'] },
  { id: 'dialog', label: 'MsgDialog', libs: ['SceMsgDialog', 'SceCommonDialog', 'SceSysmodule'], includes: ['orbis/CommonDialog.h', 'orbis/MsgDialog.h', 'orbis/Sysmodule.h'],
    init: ['sceSysmoduleLoadModule(ORBIS_SYSMODULE_MESSAGE_DIALOG);', 'sceCommonDialogInitialize();', 'sceMsgDialogInitialize();'] },
];

export function project({ name, title, titleId, modules }) {
  const dir = name.toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'myapp';
  const safeTitle = title.replace(/['"$#\\`\r\n]/g, '').trim() || 'My application';
  const id = /^[A-Z]{4}\d{5}$/.test(titleId) ? titleId : 'BREW12345';
  const contentId = `IV0000-${id}_00-${dir.toUpperCase().replace(/[^A-Z0-9]/g, '').padEnd(16, '0').slice(0, 16)}`;
  const picked = MODULES.filter((m) => modules.includes(m.id));
  const libs = [...new Set(['c', 'kernel', 'c++', ...picked.flatMap((m) => m.libs)])].map((l) => `-l${l}`).join(' ');
  const includes = [...new Set(['orbis/libkernel.h', ...picked.flatMap((m) => m.includes)])];
  const user = picked.some((m) => m.user) ? ['sceUserServiceInitialize(NULL);', 'int userID = 0;', 'sceUserServiceGetInitialUser(&userID);', ''] : [];
  const body = [...user, ...picked.flatMap((m) => [...m.init, ''])];
  const main = `#include <stdio.h>
${includes.map((i) => `#include <${i}>`).join('\n')}

int main(void)
{
    setvbuf(stdout, NULL, _IONBF, 0);
    printf("${safeTitle.replace(/%/g, '%%')}\\n");

${body.map((l) => (l ? `    ${l}\n` : '\n')).join('')}    for (;;) sceKernelUsleep(100000);
}
`;
  const makefile = (template) => template
    .replace(/^TITLE +:=.*$/m, () => `TITLE       := ${safeTitle}`)
    .replace(/^TITLE_ID +:=.*$/m, `TITLE_ID    := ${id}`)
    .replace(/^CONTENT_ID +:=.*$/m, `CONTENT_ID  := ${contentId}`)
    .replace(/^LIBS +:=.*$/m, `LIBS        := ${libs}`);
  return { dir, main, makefile, contentId, libs };
}

export const prepareScript = `#!/bin/sh
# Copie les fichiers obligatoires du paquet depuis l'exemple hello_world.
set -e
: "\${OO_PS4_TOOLCHAIN:?OO_PS4_TOOLCHAIN is not set}"
cp -r "$OO_PS4_TOOLCHAIN/samples/hello_world/sce_sys" "$OO_PS4_TOOLCHAIN/samples/hello_world/sce_module" .
mkdir -p assets
echo "OK: make"
`;
