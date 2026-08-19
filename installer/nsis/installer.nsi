; ===================================================================
; TestingEditor Windows Custom NSIS Installer Script
; Modern, high-performance installer with Shell context menu & PATH
; ===================================================================

!include "MUI2.nsh"
!include "FileFunc.nsh"
!include "LogicLib.nsh"

Name "TestingEditor"
OutFile "..\output\TestingEditor-Setup-v1.0.0.exe"
InstallDir "$LOCALAPPDATA\Programs\TestingEditor"
InstallDirRegKey HKCU "Software\TestingEditor" "Install_Dir"
RequestExecutionLevel user

; ===================================================================
; Interface Configuration
; ===================================================================
!define MUI_ABORTWARNING
!define MUI_ICON "..\..\public\logo.svg"
!define MUI_UNICON "..\..\public\logo.svg"
!define MUI_HEADERIMAGE
!define MUI_WELCOMEFINISHPAGE_BITMAP_NOSTRETCH

; Pages
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES

; Finish Page Options
!define MUI_FINISHPAGE_RUN "$INSTDIR\TestingEditor.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Launch TestingEditor now"
!insertmacro MUI_PAGE_FINISH

!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"

; ===================================================================
; Installation Steps
; ===================================================================
Section "TestingEditor Core Application" SecCore
  SetOutPath "$INSTDIR"
  
  ; Write binary files
  File /r "..\..\dist\*.*"
  File "..\..\src-tauri\target\release\testing-editor.exe"
  Rename "$INSTDIR\testing-editor.exe" "$INSTDIR\TestingEditor.exe"
  
  ; Write registry keys for uninstaller
  WriteRegStr HKCU "Software\TestingEditor" "Install_Dir" "$INSTDIR"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\TestingEditor" "DisplayName" "TestingEditor"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\TestingEditor" "UninstallString" '"$INSTDIR\uninstall.exe"'
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\TestingEditor" "DisplayIcon" "$INSTDIR\TestingEditor.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\TestingEditor" "Publisher" "TestingEditor Team"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\TestingEditor" "URLInfoAbout" "https://github.com/ImStaxis/TestingEditor"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\TestingEditor" "DisplayVersion" "1.0.0"

  ; Create shortcuts
  CreateDirectory "$SMPROGRAMS\TestingEditor"
  CreateShortcut "$SMPROGRAMS\TestingEditor\TestingEditor.lnk" "$INSTDIR\TestingEditor.exe" "" "$INSTDIR\TestingEditor.exe" 0
  CreateShortcut "$DESKTOP\TestingEditor.lnk" "$INSTDIR\TestingEditor.exe" "" "$INSTDIR\TestingEditor.exe" 0

  ; Register "Open with TestingEditor" in Windows Explorer context menu
  WriteRegStr HKCU "Software\Classes\*\shell\TestingEditor" "" "Open with TestingEditor"
  WriteRegStr HKCU "Software\Classes\*\shell\TestingEditor" "Icon" '"$INSTDIR\TestingEditor.exe",0'
  WriteRegStr HKCU "Software\Classes\*\shell\TestingEditor\command" "" '"$INSTDIR\TestingEditor.exe" "%1"'

  WriteRegStr HKCU "Software\Classes\Directory\shell\TestingEditor" "" "Open Folder in TestingEditor"
  WriteRegStr HKCU "Software\Classes\Directory\shell\TestingEditor" "Icon" '"$INSTDIR\TestingEditor.exe",0'
  WriteRegStr HKCU "Software\Classes\Directory\shell\TestingEditor\command" "" '"$INSTDIR\TestingEditor.exe" "%1"'

  ; Register .teix extension association
  WriteRegStr HKCU "Software\Classes\.teix" "" "TestingEditor.ExtensionPackage"
  WriteRegStr HKCU "Software\Classes\TestingEditor.ExtensionPackage" "" "TestingEditor Extension Package"
  WriteRegStr HKCU "Software\Classes\TestingEditor.ExtensionPackage\DefaultIcon" "" '"$INSTDIR\TestingEditor.exe",0'
  WriteRegStr HKCU "Software\Classes\TestingEditor.ExtensionPackage\shell\open\command" "" '"$INSTDIR\TestingEditor.exe" --install-extension "%1"'

  ; Create uninstaller
  WriteUninstaller "$INSTDIR\uninstall.exe"
SectionEnd

; ===================================================================
; Uninstallation Steps
; ===================================================================
Section "Uninstall"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\TestingEditor"
  DeleteRegKey HKCU "Software\TestingEditor"
  DeleteRegKey HKCU "Software\Classes\*\shell\TestingEditor"
  DeleteRegKey HKCU "Software\Classes\Directory\shell\TestingEditor"
  DeleteRegKey HKCU "Software\Classes\.teix"
  DeleteRegKey HKCU "Software\Classes\TestingEditor.ExtensionPackage"

  Delete "$DESKTOP\TestingEditor.lnk"
  Delete "$SMPROGRAMS\TestingEditor\TestingEditor.lnk"
  RMDir "$SMPROGRAMS\TestingEditor"

  RMDir /r "$INSTDIR"
SectionEnd
