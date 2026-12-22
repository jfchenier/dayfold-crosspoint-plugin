// Dayfold setup card on the reader's Settings web page. It saves the server
// address in config.json and the feed token in token.json, both inside this
// plugin's folder; the on-reader catalog (device.json) reads them. On
// CrossSmudge it can also turn on Today's Paper on the Home menu, which opens
// the newest edition in the download folder, or this catalog when today's
// edition is missing.
CrossPoint.registerPlugin((container, api) => {
  const heading = document.createElement('h2');
  heading.textContent = 'Dayfold';
  const help = document.createElement('p');
  help.textContent =
    'Enter your Dayfold server address and feed token. They are saved on the SD card, ' +
    'so anyone with the card can read the token.';

  const field = (label, type) => {
    const wrap = document.createElement('label');
    wrap.textContent = label;
    const input = document.createElement('input');
    input.type = type;
    input.autocomplete = 'off';
    input.style.display = 'block';
    input.style.width = '100%';
    wrap.append(input);
    return { wrap, input };
  };
  const server = field('Server address (for example https://dayfold.example.com)', 'url');
  const token = field('Feed token', 'password');
  const folder = field('Download folder', 'text');
  folder.input.value = '/News';
  const paper = document.createElement('label');
  const paperBox = document.createElement('input');
  paperBox.type = 'checkbox';
  paperBox.checked = true;
  paper.append(paperBox, ' Show Today\u2019s Paper on the Home menu (CrossSmudge)');
  paper.style.display = 'block';

  const button = document.createElement('button');
  button.textContent = 'Save';
  const message = document.createElement('p');
  container.append(heading, help, server.wrap, token.wrap, folder.wrap, paper, button, message);

  const b64 = (text) => btoa(String.fromCharCode(...new TextEncoder().encode(text)));

  button.addEventListener('click', async () => {
    const address = server.input.value.trim().replace(/\/+$/, '');
    const secret = token.input.value.trim();
    const dest = folder.input.value.trim() || '/News';
    if (!/^https?:\/\/[^/\s]+/.test(address)) {
      message.textContent = 'The server address must start with http:// or https://';
      return;
    }
    if (!secret) {
      message.textContent = 'Enter the feed token from Dayfold\u2019s Distribution settings';
      return;
    }
    if (!dest.startsWith('/') || dest.includes('..')) {
      message.textContent = 'The download folder must start with /';
      return;
    }
    button.disabled = true;
    try {
      await api.writeFile(`${api.dir}/config.json`, b64(JSON.stringify({ server: address, dest_dir: dest })));
      await api.writeFile(`${api.dir}/token.json`, b64(JSON.stringify({ token: secret })));
      if (paperBox.checked) {
        // Read by CrossSmudge's Today's Paper; other firmware ignores it.
        await api.writeFile('/.crosssmudge/daily-paper.json', b64(JSON.stringify({ folder: dest, plugin: 'dayfold' })));
      }
      token.input.value = '';
      message.textContent = paperBox.checked
        ? 'Saved. Today\u2019s Paper shows on the Home menu the next time you open it.'
        : 'Saved. Open Home > Plugins > Dayfold on the reader.';
    } catch (error) {
      message.textContent = error.message || 'Saving failed';
    } finally {
      button.disabled = false;
    }
  });
});
