# AI Avatar (MetaHuman + Convai)

A realistic talking avatar built in Unreal Engine 5 with MetaHuman and Convai
(speech-to-text, LLM, text-to-speech and lip-sync).

## Versions (checked 2026-12-23)
- **Unreal Engine 5.8.** UE 5.9 is out, but the Convai plugin currently supports only UE 5.0-5.8.
- MetaHuman Creator now runs **inside the Unreal Editor**. The web app is being retired.
- Convai plugin: install from Fab, still in beta. For lip-sync, use the `Convai Face Sync` component in `MetaHuman Blendshapes` mode.

## Phases
- [ ] 0. Hardware check
- [ ] 1. Setup: Epic Launcher, UE 5.8 (with MetaHuman Creator Core Data), Visual Studio 2022, Third Person project
- [ ] 2. Avatar: create the MetaHuman, place it in the level, frame the face with the camera
- [ ] 3. AI brain: Convai account, character, plugin, API key, Chatbot and Face Sync components
- [ ] 4. Test: push-to-talk, avatar answers with lip-sync
- [ ] 5. Later: package as .exe

## API keys
Never put API keys in git, screenshots or Blueprints that get committed.
- Keep the Convai key in a local password manager or in `.env` (gitignored).
- Paste it into Unreal under Project Settings > Convai. It is saved in `Config/DefaultGame.ini` or `Saved/`, so check that file before you commit.
