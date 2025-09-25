import { 
  Cell,
  Slice, 
  Address, 
  Builder, 
  beginCell, 
  ComputeError, 
  TupleItem, 
  TupleReader, 
  Dictionary, 
  contractAddress, 
  ContractProvider, 
  Sender, 
  Contract, 
  ContractABI, 
  ABIType,
  ABIGetter,
  ABIReceiver,
  TupleBuilder,
  DictionaryValue
} from '@ton/core';

export type StateInit = {
  $$type: 'StateInit';
  code: Cell;
  data: Cell;
}

export function storeStateInit(src: StateInit) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeRef(src.code);
      b_0.storeRef(src.data);
  };
}

export function loadStateInit(slice: Slice) {
  let sc_0 = slice;
  let _code = sc_0.loadRef();
  let _data = sc_0.loadRef();
  return { $$type: 'StateInit' as const, code: _code, data: _data };
}

function loadTupleStateInit(source: TupleReader) {
  let _code = source.readCell();
  let _data = source.readCell();
  return { $$type: 'StateInit' as const, code: _code, data: _data };
}

function loadGetterTupleStateInit(source: TupleReader) {
  let _code = source.readCell();
  let _data = source.readCell();
  return { $$type: 'StateInit' as const, code: _code, data: _data };
}

function storeTupleStateInit(source: StateInit) {
  let builder = new TupleBuilder();
  builder.writeCell(source.code);
  builder.writeCell(source.data);
  return builder.build();
}

function dictValueParserStateInit(): DictionaryValue<StateInit> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeStateInit(src)).endCell());
      },
      parse: (src) => {
          return loadStateInit(src.loadRef().beginParse());
      }
  }
}

export type StdAddress = {
  $$type: 'StdAddress';
  workchain: bigint;
  address: bigint;
}

export function storeStdAddress(src: StdAddress) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeInt(src.workchain, 8);
      b_0.storeUint(src.address, 256);
  };
}

export function loadStdAddress(slice: Slice) {
  let sc_0 = slice;
  let _workchain = sc_0.loadIntBig(8);
  let _address = sc_0.loadUintBig(256);
  return { $$type: 'StdAddress' as const, workchain: _workchain, address: _address };
}

function loadTupleStdAddress(source: TupleReader) {
  let _workchain = source.readBigNumber();
  let _address = source.readBigNumber();
  return { $$type: 'StdAddress' as const, workchain: _workchain, address: _address };
}

function loadGetterTupleStdAddress(source: TupleReader) {
  let _workchain = source.readBigNumber();
  let _address = source.readBigNumber();
  return { $$type: 'StdAddress' as const, workchain: _workchain, address: _address };
}

function storeTupleStdAddress(source: StdAddress) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.workchain);
  builder.writeNumber(source.address);
  return builder.build();
}

function dictValueParserStdAddress(): DictionaryValue<StdAddress> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeStdAddress(src)).endCell());
      },
      parse: (src) => {
          return loadStdAddress(src.loadRef().beginParse());
      }
  }
}

export type VarAddress = {
  $$type: 'VarAddress';
  workchain: bigint;
  address: Slice;
}

export function storeVarAddress(src: VarAddress) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeInt(src.workchain, 32);
      b_0.storeRef(src.address.asCell());
  };
}

export function loadVarAddress(slice: Slice) {
  let sc_0 = slice;
  let _workchain = sc_0.loadIntBig(32);
  let _address = sc_0.loadRef().asSlice();
  return { $$type: 'VarAddress' as const, workchain: _workchain, address: _address };
}

function loadTupleVarAddress(source: TupleReader) {
  let _workchain = source.readBigNumber();
  let _address = source.readCell().asSlice();
  return { $$type: 'VarAddress' as const, workchain: _workchain, address: _address };
}

function loadGetterTupleVarAddress(source: TupleReader) {
  let _workchain = source.readBigNumber();
  let _address = source.readCell().asSlice();
  return { $$type: 'VarAddress' as const, workchain: _workchain, address: _address };
}

function storeTupleVarAddress(source: VarAddress) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.workchain);
  builder.writeSlice(source.address.asCell());
  return builder.build();
}

function dictValueParserVarAddress(): DictionaryValue<VarAddress> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeVarAddress(src)).endCell());
      },
      parse: (src) => {
          return loadVarAddress(src.loadRef().beginParse());
      }
  }
}

export type Context = {
  $$type: 'Context';
  bounced: boolean;
  sender: Address;
  value: bigint;
  raw: Slice;
}

export function storeContext(src: Context) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeBit(src.bounced);
      b_0.storeAddress(src.sender);
      b_0.storeInt(src.value, 257);
      b_0.storeRef(src.raw.asCell());
  };
}

export function loadContext(slice: Slice) {
  let sc_0 = slice;
  let _bounced = sc_0.loadBit();
  let _sender = sc_0.loadAddress();
  let _value = sc_0.loadIntBig(257);
  let _raw = sc_0.loadRef().asSlice();
  return { $$type: 'Context' as const, bounced: _bounced, sender: _sender, value: _value, raw: _raw };
}

function loadTupleContext(source: TupleReader) {
  let _bounced = source.readBoolean();
  let _sender = source.readAddress();
  let _value = source.readBigNumber();
  let _raw = source.readCell().asSlice();
  return { $$type: 'Context' as const, bounced: _bounced, sender: _sender, value: _value, raw: _raw };
}

function loadGetterTupleContext(source: TupleReader) {
  let _bounced = source.readBoolean();
  let _sender = source.readAddress();
  let _value = source.readBigNumber();
  let _raw = source.readCell().asSlice();
  return { $$type: 'Context' as const, bounced: _bounced, sender: _sender, value: _value, raw: _raw };
}

function storeTupleContext(source: Context) {
  let builder = new TupleBuilder();
  builder.writeBoolean(source.bounced);
  builder.writeAddress(source.sender);
  builder.writeNumber(source.value);
  builder.writeSlice(source.raw.asCell());
  return builder.build();
}

function dictValueParserContext(): DictionaryValue<Context> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeContext(src)).endCell());
      },
      parse: (src) => {
          return loadContext(src.loadRef().beginParse());
      }
  }
}

export type SendParameters = {
  $$type: 'SendParameters';
  bounce: boolean;
  to: Address;
  value: bigint;
  mode: bigint;
  body: Cell | null;
  code: Cell | null;
  data: Cell | null;
}

export function storeSendParameters(src: SendParameters) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeBit(src.bounce);
      b_0.storeAddress(src.to);
      b_0.storeInt(src.value, 257);
      b_0.storeInt(src.mode, 257);
      if (src.body !== null && src.body !== undefined) { b_0.storeBit(true).storeRef(src.body); } else { b_0.storeBit(false); }
      if (src.code !== null && src.code !== undefined) { b_0.storeBit(true).storeRef(src.code); } else { b_0.storeBit(false); }
      if (src.data !== null && src.data !== undefined) { b_0.storeBit(true).storeRef(src.data); } else { b_0.storeBit(false); }
  };
}

export function loadSendParameters(slice: Slice) {
  let sc_0 = slice;
  let _bounce = sc_0.loadBit();
  let _to = sc_0.loadAddress();
  let _value = sc_0.loadIntBig(257);
  let _mode = sc_0.loadIntBig(257);
  let _body = sc_0.loadBit() ? sc_0.loadRef() : null;
  let _code = sc_0.loadBit() ? sc_0.loadRef() : null;
  let _data = sc_0.loadBit() ? sc_0.loadRef() : null;
  return { $$type: 'SendParameters' as const, bounce: _bounce, to: _to, value: _value, mode: _mode, body: _body, code: _code, data: _data };
}

function loadTupleSendParameters(source: TupleReader) {
  let _bounce = source.readBoolean();
  let _to = source.readAddress();
  let _value = source.readBigNumber();
  let _mode = source.readBigNumber();
  let _body = source.readCellOpt();
  let _code = source.readCellOpt();
  let _data = source.readCellOpt();
  return { $$type: 'SendParameters' as const, bounce: _bounce, to: _to, value: _value, mode: _mode, body: _body, code: _code, data: _data };
}

function loadGetterTupleSendParameters(source: TupleReader) {
  let _bounce = source.readBoolean();
  let _to = source.readAddress();
  let _value = source.readBigNumber();
  let _mode = source.readBigNumber();
  let _body = source.readCellOpt();
  let _code = source.readCellOpt();
  let _data = source.readCellOpt();
  return { $$type: 'SendParameters' as const, bounce: _bounce, to: _to, value: _value, mode: _mode, body: _body, code: _code, data: _data };
}

function storeTupleSendParameters(source: SendParameters) {
  let builder = new TupleBuilder();
  builder.writeBoolean(source.bounce);
  builder.writeAddress(source.to);
  builder.writeNumber(source.value);
  builder.writeNumber(source.mode);
  builder.writeCell(source.body);
  builder.writeCell(source.code);
  builder.writeCell(source.data);
  return builder.build();
}

function dictValueParserSendParameters(): DictionaryValue<SendParameters> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeSendParameters(src)).endCell());
      },
      parse: (src) => {
          return loadSendParameters(src.loadRef().beginParse());
      }
  }
}

export type Deploy = {
  $$type: 'Deploy';
  queryId: bigint;
}

export function storeDeploy(src: Deploy) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(2490013878, 32);
      b_0.storeUint(src.queryId, 64);
  };
}

export function loadDeploy(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2490013878) { throw Error('Invalid prefix'); }
  let _queryId = sc_0.loadUintBig(64);
  return { $$type: 'Deploy' as const, queryId: _queryId };
}

function loadTupleDeploy(source: TupleReader) {
  let _queryId = source.readBigNumber();
  return { $$type: 'Deploy' as const, queryId: _queryId };
}

function loadGetterTupleDeploy(source: TupleReader) {
  let _queryId = source.readBigNumber();
  return { $$type: 'Deploy' as const, queryId: _queryId };
}

function storeTupleDeploy(source: Deploy) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.queryId);
  return builder.build();
}

function dictValueParserDeploy(): DictionaryValue<Deploy> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeDeploy(src)).endCell());
      },
      parse: (src) => {
          return loadDeploy(src.loadRef().beginParse());
      }
  }
}

export type DeployOk = {
  $$type: 'DeployOk';
  queryId: bigint;
}

export function storeDeployOk(src: DeployOk) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(2952335191, 32);
      b_0.storeUint(src.queryId, 64);
  };
}

export function loadDeployOk(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2952335191) { throw Error('Invalid prefix'); }
  let _queryId = sc_0.loadUintBig(64);
  return { $$type: 'DeployOk' as const, queryId: _queryId };
}

function loadTupleDeployOk(source: TupleReader) {
  let _queryId = source.readBigNumber();
  return { $$type: 'DeployOk' as const, queryId: _queryId };
}

function loadGetterTupleDeployOk(source: TupleReader) {
  let _queryId = source.readBigNumber();
  return { $$type: 'DeployOk' as const, queryId: _queryId };
}

function storeTupleDeployOk(source: DeployOk) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.queryId);
  return builder.build();
}

function dictValueParserDeployOk(): DictionaryValue<DeployOk> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeDeployOk(src)).endCell());
      },
      parse: (src) => {
          return loadDeployOk(src.loadRef().beginParse());
      }
  }
}

export type FactoryDeploy = {
  $$type: 'FactoryDeploy';
  queryId: bigint;
  cashback: Address;
}

export function storeFactoryDeploy(src: FactoryDeploy) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(1829761339, 32);
      b_0.storeUint(src.queryId, 64);
      b_0.storeAddress(src.cashback);
  };
}

export function loadFactoryDeploy(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 1829761339) { throw Error('Invalid prefix'); }
  let _queryId = sc_0.loadUintBig(64);
  let _cashback = sc_0.loadAddress();
  return { $$type: 'FactoryDeploy' as const, queryId: _queryId, cashback: _cashback };
}

function loadTupleFactoryDeploy(source: TupleReader) {
  let _queryId = source.readBigNumber();
  let _cashback = source.readAddress();
  return { $$type: 'FactoryDeploy' as const, queryId: _queryId, cashback: _cashback };
}

function loadGetterTupleFactoryDeploy(source: TupleReader) {
  let _queryId = source.readBigNumber();
  let _cashback = source.readAddress();
  return { $$type: 'FactoryDeploy' as const, queryId: _queryId, cashback: _cashback };
}

function storeTupleFactoryDeploy(source: FactoryDeploy) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.queryId);
  builder.writeAddress(source.cashback);
  return builder.build();
}

function dictValueParserFactoryDeploy(): DictionaryValue<FactoryDeploy> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeFactoryDeploy(src)).endCell());
      },
      parse: (src) => {
          return loadFactoryDeploy(src.loadRef().beginParse());
      }
  }
}

export type ChangeOwner = {
  $$type: 'ChangeOwner';
  queryId: bigint;
  newOwner: Address;
}

export function storeChangeOwner(src: ChangeOwner) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(2174598809, 32);
      b_0.storeUint(src.queryId, 64);
      b_0.storeAddress(src.newOwner);
  };
}

export function loadChangeOwner(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2174598809) { throw Error('Invalid prefix'); }
  let _queryId = sc_0.loadUintBig(64);
  let _newOwner = sc_0.loadAddress();
  return { $$type: 'ChangeOwner' as const, queryId: _queryId, newOwner: _newOwner };
}

function loadTupleChangeOwner(source: TupleReader) {
  let _queryId = source.readBigNumber();
  let _newOwner = source.readAddress();
  return { $$type: 'ChangeOwner' as const, queryId: _queryId, newOwner: _newOwner };
}

function loadGetterTupleChangeOwner(source: TupleReader) {
  let _queryId = source.readBigNumber();
  let _newOwner = source.readAddress();
  return { $$type: 'ChangeOwner' as const, queryId: _queryId, newOwner: _newOwner };
}

function storeTupleChangeOwner(source: ChangeOwner) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.queryId);
  builder.writeAddress(source.newOwner);
  return builder.build();
}

function dictValueParserChangeOwner(): DictionaryValue<ChangeOwner> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeChangeOwner(src)).endCell());
      },
      parse: (src) => {
          return loadChangeOwner(src.loadRef().beginParse());
      }
  }
}

export type ChangeOwnerOk = {
  $$type: 'ChangeOwnerOk';
  queryId: bigint;
  newOwner: Address;
}

export function storeChangeOwnerOk(src: ChangeOwnerOk) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(846932810, 32);
      b_0.storeUint(src.queryId, 64);
      b_0.storeAddress(src.newOwner);
  };
}

export function loadChangeOwnerOk(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 846932810) { throw Error('Invalid prefix'); }
  let _queryId = sc_0.loadUintBig(64);
  let _newOwner = sc_0.loadAddress();
  return { $$type: 'ChangeOwnerOk' as const, queryId: _queryId, newOwner: _newOwner };
}

function loadTupleChangeOwnerOk(source: TupleReader) {
  let _queryId = source.readBigNumber();
  let _newOwner = source.readAddress();
  return { $$type: 'ChangeOwnerOk' as const, queryId: _queryId, newOwner: _newOwner };
}

function loadGetterTupleChangeOwnerOk(source: TupleReader) {
  let _queryId = source.readBigNumber();
  let _newOwner = source.readAddress();
  return { $$type: 'ChangeOwnerOk' as const, queryId: _queryId, newOwner: _newOwner };
}

function storeTupleChangeOwnerOk(source: ChangeOwnerOk) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.queryId);
  builder.writeAddress(source.newOwner);
  return builder.build();
}

function dictValueParserChangeOwnerOk(): DictionaryValue<ChangeOwnerOk> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeChangeOwnerOk(src)).endCell());
      },
      parse: (src) => {
          return loadChangeOwnerOk(src.loadRef().beginParse());
      }
  }
}

export type JettonDefaultWallet$Data = {
  $$type: 'JettonDefaultWallet$Data';
  balance: bigint;
  owner: Address;
  master: Address;
}

export function storeJettonDefaultWallet$Data(src: JettonDefaultWallet$Data) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeCoins(src.balance);
      b_0.storeAddress(src.owner);
      b_0.storeAddress(src.master);
  };
}

export function loadJettonDefaultWallet$Data(slice: Slice) {
  let sc_0 = slice;
  let _balance = sc_0.loadCoins();
  let _owner = sc_0.loadAddress();
  let _master = sc_0.loadAddress();
  return { $$type: 'JettonDefaultWallet$Data' as const, balance: _balance, owner: _owner, master: _master };
}

function loadTupleJettonDefaultWallet$Data(source: TupleReader) {
  let _balance = source.readBigNumber();
  let _owner = source.readAddress();
  let _master = source.readAddress();
  return { $$type: 'JettonDefaultWallet$Data' as const, balance: _balance, owner: _owner, master: _master };
}

function loadGetterTupleJettonDefaultWallet$Data(source: TupleReader) {
  let _balance = source.readBigNumber();
  let _owner = source.readAddress();
  let _master = source.readAddress();
  return { $$type: 'JettonDefaultWallet$Data' as const, balance: _balance, owner: _owner, master: _master };
}

function storeTupleJettonDefaultWallet$Data(source: JettonDefaultWallet$Data) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.balance);
  builder.writeAddress(source.owner);
  builder.writeAddress(source.master);
  return builder.build();
}

function dictValueParserJettonDefaultWallet$Data(): DictionaryValue<JettonDefaultWallet$Data> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeJettonDefaultWallet$Data(src)).endCell());
      },
      parse: (src) => {
          return loadJettonDefaultWallet$Data(src.loadRef().beginParse());
      }
  }
}

export type JettonData = {
  $$type: 'JettonData';
  total_supply: bigint;
  mintable: boolean;
  owner: Address;
  content: Cell;
  wallet_code: Cell;
}

export function storeJettonData(src: JettonData) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeInt(src.total_supply, 257);
      b_0.storeBit(src.mintable);
      b_0.storeAddress(src.owner);
      b_0.storeRef(src.content);
      b_0.storeRef(src.wallet_code);
  };
}

export function loadJettonData(slice: Slice) {
  let sc_0 = slice;
  let _total_supply = sc_0.loadIntBig(257);
  let _mintable = sc_0.loadBit();
  let _owner = sc_0.loadAddress();
  let _content = sc_0.loadRef();
  let _wallet_code = sc_0.loadRef();
  return { $$type: 'JettonData' as const, total_supply: _total_supply, mintable: _mintable, owner: _owner, content: _content, wallet_code: _wallet_code };
}

function loadTupleJettonData(source: TupleReader) {
  let _total_supply = source.readBigNumber();
  let _mintable = source.readBoolean();
  let _owner = source.readAddress();
  let _content = source.readCell();
  let _wallet_code = source.readCell();
  return { $$type: 'JettonData' as const, total_supply: _total_supply, mintable: _mintable, owner: _owner, content: _content, wallet_code: _wallet_code };
}

function loadGetterTupleJettonData(source: TupleReader) {
  let _total_supply = source.readBigNumber();
  let _mintable = source.readBoolean();
  let _owner = source.readAddress();
  let _content = source.readCell();
  let _wallet_code = source.readCell();
  return { $$type: 'JettonData' as const, total_supply: _total_supply, mintable: _mintable, owner: _owner, content: _content, wallet_code: _wallet_code };
}

function storeTupleJettonData(source: JettonData) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.total_supply);
  builder.writeBoolean(source.mintable);
  builder.writeAddress(source.owner);
  builder.writeCell(source.content);
  builder.writeCell(source.wallet_code);
  return builder.build();
}

function dictValueParserJettonData(): DictionaryValue<JettonData> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeJettonData(src)).endCell());
      },
      parse: (src) => {
          return loadJettonData(src.loadRef().beginParse());
      }
  }
}

export type JettonWalletData = {
  $$type: 'JettonWalletData';
  balance: bigint;
  owner: Address;
  master: Address;
  code: Cell;
}

export function storeJettonWalletData(src: JettonWalletData) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeInt(src.balance, 257);
      b_0.storeAddress(src.owner);
      b_0.storeAddress(src.master);
      b_0.storeRef(src.code);
  };
}

export function loadJettonWalletData(slice: Slice) {
  let sc_0 = slice;
  let _balance = sc_0.loadIntBig(257);
  let _owner = sc_0.loadAddress();
  let _master = sc_0.loadAddress();
  let _code = sc_0.loadRef();
  return { $$type: 'JettonWalletData' as const, balance: _balance, owner: _owner, master: _master, code: _code };
}

function loadTupleJettonWalletData(source: TupleReader) {
  let _balance = source.readBigNumber();
  let _owner = source.readAddress();
  let _master = source.readAddress();
  let _code = source.readCell();
  return { $$type: 'JettonWalletData' as const, balance: _balance, owner: _owner, master: _master, code: _code };
}

function loadGetterTupleJettonWalletData(source: TupleReader) {
  let _balance = source.readBigNumber();
  let _owner = source.readAddress();
  let _master = source.readAddress();
  let _code = source.readCell();
  return { $$type: 'JettonWalletData' as const, balance: _balance, owner: _owner, master: _master, code: _code };
}

function storeTupleJettonWalletData(source: JettonWalletData) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.balance);
  builder.writeAddress(source.owner);
  builder.writeAddress(source.master);
  builder.writeCell(source.code);
  return builder.build();
}

function dictValueParserJettonWalletData(): DictionaryValue<JettonWalletData> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeJettonWalletData(src)).endCell());
      },
      parse: (src) => {
          return loadJettonWalletData(src.loadRef().beginParse());
      }
  }
}

export type TokenTransfer = {
  $$type: 'TokenTransfer';
  query_id: bigint;
  amount: bigint;
  sender: Address;
  response_destination: Address | null;
  custom_payload: Cell | null;
  forward_ton_amount: bigint;
  forward_payload: Slice;
}

export function storeTokenTransfer(src: TokenTransfer) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(260734629, 32);
      b_0.storeUint(src.query_id, 64);
      b_0.storeCoins(src.amount);
      b_0.storeAddress(src.sender);
      b_0.storeAddress(src.response_destination);
      if (src.custom_payload !== null && src.custom_payload !== undefined) { b_0.storeBit(true).storeRef(src.custom_payload); } else { b_0.storeBit(false); }
      b_0.storeCoins(src.forward_ton_amount);
      b_0.storeBuilder(src.forward_payload.asBuilder());
  };
}

export function loadTokenTransfer(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 260734629) { throw Error('Invalid prefix'); }
  let _query_id = sc_0.loadUintBig(64);
  let _amount = sc_0.loadCoins();
  let _sender = sc_0.loadAddress();
  let _response_destination = sc_0.loadMaybeAddress();
  let _custom_payload = sc_0.loadBit() ? sc_0.loadRef() : null;
  let _forward_ton_amount = sc_0.loadCoins();
  let _forward_payload = sc_0;
  return { $$type: 'TokenTransfer' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination, custom_payload: _custom_payload, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function loadTupleTokenTransfer(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _sender = source.readAddress();
  let _response_destination = source.readAddressOpt();
  let _custom_payload = source.readCellOpt();
  let _forward_ton_amount = source.readBigNumber();
  let _forward_payload = source.readCell().asSlice();
  return { $$type: 'TokenTransfer' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination, custom_payload: _custom_payload, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function loadGetterTupleTokenTransfer(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _sender = source.readAddress();
  let _response_destination = source.readAddressOpt();
  let _custom_payload = source.readCellOpt();
  let _forward_ton_amount = source.readBigNumber();
  let _forward_payload = source.readCell().asSlice();
  return { $$type: 'TokenTransfer' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination, custom_payload: _custom_payload, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function storeTupleTokenTransfer(source: TokenTransfer) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  builder.writeNumber(source.amount);
  builder.writeAddress(source.sender);
  builder.writeAddress(source.response_destination);
  builder.writeCell(source.custom_payload);
  builder.writeNumber(source.forward_ton_amount);
  builder.writeSlice(source.forward_payload.asCell());
  return builder.build();
}

function dictValueParserTokenTransfer(): DictionaryValue<TokenTransfer> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeTokenTransfer(src)).endCell());
      },
      parse: (src) => {
          return loadTokenTransfer(src.loadRef().beginParse());
      }
  }
}

export type TokenTransferInternal = {
  $$type: 'TokenTransferInternal';
  query_id: bigint;
  amount: bigint;
  from: Address;
  response_destination: Address | null;
  forward_ton_amount: bigint;
  forward_payload: Slice;
}

export function storeTokenTransferInternal(src: TokenTransferInternal) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(395134233, 32);
      b_0.storeUint(src.query_id, 64);
      b_0.storeCoins(src.amount);
      b_0.storeAddress(src.from);
      b_0.storeAddress(src.response_destination);
      b_0.storeCoins(src.forward_ton_amount);
      b_0.storeBuilder(src.forward_payload.asBuilder());
  };
}

export function loadTokenTransferInternal(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 395134233) { throw Error('Invalid prefix'); }
  let _query_id = sc_0.loadUintBig(64);
  let _amount = sc_0.loadCoins();
  let _from = sc_0.loadAddress();
  let _response_destination = sc_0.loadMaybeAddress();
  let _forward_ton_amount = sc_0.loadCoins();
  let _forward_payload = sc_0;
  return { $$type: 'TokenTransferInternal' as const, query_id: _query_id, amount: _amount, from: _from, response_destination: _response_destination, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function loadTupleTokenTransferInternal(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _from = source.readAddress();
  let _response_destination = source.readAddressOpt();
  let _forward_ton_amount = source.readBigNumber();
  let _forward_payload = source.readCell().asSlice();
  return { $$type: 'TokenTransferInternal' as const, query_id: _query_id, amount: _amount, from: _from, response_destination: _response_destination, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function loadGetterTupleTokenTransferInternal(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _from = source.readAddress();
  let _response_destination = source.readAddressOpt();
  let _forward_ton_amount = source.readBigNumber();
  let _forward_payload = source.readCell().asSlice();
  return { $$type: 'TokenTransferInternal' as const, query_id: _query_id, amount: _amount, from: _from, response_destination: _response_destination, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function storeTupleTokenTransferInternal(source: TokenTransferInternal) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  builder.writeNumber(source.amount);
  builder.writeAddress(source.from);
  builder.writeAddress(source.response_destination);
  builder.writeNumber(source.forward_ton_amount);
  builder.writeSlice(source.forward_payload.asCell());
  return builder.build();
}

function dictValueParserTokenTransferInternal(): DictionaryValue<TokenTransferInternal> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeTokenTransferInternal(src)).endCell());
      },
      parse: (src) => {
          return loadTokenTransferInternal(src.loadRef().beginParse());
      }
  }
}

export type TokenNotification = {
  $$type: 'TokenNotification';
  query_id: bigint;
  amount: bigint;
  from: Address;
  forward_payload: Slice;
}

export function storeTokenNotification(src: TokenNotification) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(1935855772, 32);
      b_0.storeUint(src.query_id, 64);
      b_0.storeCoins(src.amount);
      b_0.storeAddress(src.from);
      b_0.storeBuilder(src.forward_payload.asBuilder());
  };
}

export function loadTokenNotification(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 1935855772) { throw Error('Invalid prefix'); }
  let _query_id = sc_0.loadUintBig(64);
  let _amount = sc_0.loadCoins();
  let _from = sc_0.loadAddress();
  let _forward_payload = sc_0;
  return { $$type: 'TokenNotification' as const, query_id: _query_id, amount: _amount, from: _from, forward_payload: _forward_payload };
}

function loadTupleTokenNotification(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _from = source.readAddress();
  let _forward_payload = source.readCell().asSlice();
  return { $$type: 'TokenNotification' as const, query_id: _query_id, amount: _amount, from: _from, forward_payload: _forward_payload };
}

function loadGetterTupleTokenNotification(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _from = source.readAddress();
  let _forward_payload = source.readCell().asSlice();
  return { $$type: 'TokenNotification' as const, query_id: _query_id, amount: _amount, from: _from, forward_payload: _forward_payload };
}

function storeTupleTokenNotification(source: TokenNotification) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  builder.writeNumber(source.amount);
  builder.writeAddress(source.from);
  builder.writeSlice(source.forward_payload.asCell());
  return builder.build();
}

function dictValueParserTokenNotification(): DictionaryValue<TokenNotification> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeTokenNotification(src)).endCell());
      },
      parse: (src) => {
          return loadTokenNotification(src.loadRef().beginParse());
      }
  }
}

export type TokenBurn = {
  $$type: 'TokenBurn';
  query_id: bigint;
  amount: bigint;
  response_destination: Address | null;
  custom_payload: Cell | null;
}

export function storeTokenBurn(src: TokenBurn) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(1499400124, 32);
      b_0.storeUint(src.query_id, 64);
      b_0.storeCoins(src.amount);
      b_0.storeAddress(src.response_destination);
      if (src.custom_payload !== null && src.custom_payload !== undefined) { b_0.storeBit(true).storeRef(src.custom_payload); } else { b_0.storeBit(false); }
  };
}

export function loadTokenBurn(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 1499400124) { throw Error('Invalid prefix'); }
  let _query_id = sc_0.loadUintBig(64);
  let _amount = sc_0.loadCoins();
  let _response_destination = sc_0.loadMaybeAddress();
  let _custom_payload = sc_0.loadBit() ? sc_0.loadRef() : null;
  return { $$type: 'TokenBurn' as const, query_id: _query_id, amount: _amount, response_destination: _response_destination, custom_payload: _custom_payload };
}

function loadTupleTokenBurn(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _response_destination = source.readAddressOpt();
  let _custom_payload = source.readCellOpt();
  return { $$type: 'TokenBurn' as const, query_id: _query_id, amount: _amount, response_destination: _response_destination, custom_payload: _custom_payload };
}

function loadGetterTupleTokenBurn(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _response_destination = source.readAddressOpt();
  let _custom_payload = source.readCellOpt();
  return { $$type: 'TokenBurn' as const, query_id: _query_id, amount: _amount, response_destination: _response_destination, custom_payload: _custom_payload };
}

function storeTupleTokenBurn(source: TokenBurn) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  builder.writeNumber(source.amount);
  builder.writeAddress(source.response_destination);
  builder.writeCell(source.custom_payload);
  return builder.build();
}

function dictValueParserTokenBurn(): DictionaryValue<TokenBurn> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeTokenBurn(src)).endCell());
      },
      parse: (src) => {
          return loadTokenBurn(src.loadRef().beginParse());
      }
  }
}

export type TokenBurnNotification = {
  $$type: 'TokenBurnNotification';
  query_id: bigint;
  amount: bigint;
  sender: Address;
  response_destination: Address | null;
}

export function storeTokenBurnNotification(src: TokenBurnNotification) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(2078119902, 32);
      b_0.storeUint(src.query_id, 64);
      b_0.storeCoins(src.amount);
      b_0.storeAddress(src.sender);
      b_0.storeAddress(src.response_destination);
  };
}

export function loadTokenBurnNotification(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2078119902) { throw Error('Invalid prefix'); }
  let _query_id = sc_0.loadUintBig(64);
  let _amount = sc_0.loadCoins();
  let _sender = sc_0.loadAddress();
  let _response_destination = sc_0.loadMaybeAddress();
  return { $$type: 'TokenBurnNotification' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination };
}

function loadTupleTokenBurnNotification(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _sender = source.readAddress();
  let _response_destination = source.readAddressOpt();
  return { $$type: 'TokenBurnNotification' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination };
}

function loadGetterTupleTokenBurnNotification(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _sender = source.readAddress();
  let _response_destination = source.readAddressOpt();
  return { $$type: 'TokenBurnNotification' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination };
}

function storeTupleTokenBurnNotification(source: TokenBurnNotification) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  builder.writeNumber(source.amount);
  builder.writeAddress(source.sender);
  builder.writeAddress(source.response_destination);
  return builder.build();
}

function dictValueParserTokenBurnNotification(): DictionaryValue<TokenBurnNotification> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeTokenBurnNotification(src)).endCell());
      },
      parse: (src) => {
          return loadTokenBurnNotification(src.loadRef().beginParse());
      }
  }
}

export type TokenExcesses = {
  $$type: 'TokenExcesses';
  query_id: bigint;
}

export function storeTokenExcesses(src: TokenExcesses) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(3576854235, 32);
      b_0.storeUint(src.query_id, 64);
  };
}

export function loadTokenExcesses(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 3576854235) { throw Error('Invalid prefix'); }
  let _query_id = sc_0.loadUintBig(64);
  return { $$type: 'TokenExcesses' as const, query_id: _query_id };
}

function loadTupleTokenExcesses(source: TupleReader) {
  let _query_id = source.readBigNumber();
  return { $$type: 'TokenExcesses' as const, query_id: _query_id };
}

function loadGetterTupleTokenExcesses(source: TupleReader) {
  let _query_id = source.readBigNumber();
  return { $$type: 'TokenExcesses' as const, query_id: _query_id };
}

function storeTupleTokenExcesses(source: TokenExcesses) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  return builder.build();
}

function dictValueParserTokenExcesses(): DictionaryValue<TokenExcesses> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeTokenExcesses(src)).endCell());
      },
      parse: (src) => {
          return loadTokenExcesses(src.loadRef().beginParse());
      }
  }
}

export type TokenUpdateContent = {
  $$type: 'TokenUpdateContent';
  content: Cell;
}

export function storeTokenUpdateContent(src: TokenUpdateContent) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(2937889386, 32);
      b_0.storeRef(src.content);
  };
}

export function loadTokenUpdateContent(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2937889386) { throw Error('Invalid prefix'); }
  let _content = sc_0.loadRef();
  return { $$type: 'TokenUpdateContent' as const, content: _content };
}

function loadTupleTokenUpdateContent(source: TupleReader) {
  let _content = source.readCell();
  return { $$type: 'TokenUpdateContent' as const, content: _content };
}

function loadGetterTupleTokenUpdateContent(source: TupleReader) {
  let _content = source.readCell();
  return { $$type: 'TokenUpdateContent' as const, content: _content };
}

function storeTupleTokenUpdateContent(source: TokenUpdateContent) {
  let builder = new TupleBuilder();
  builder.writeCell(source.content);
  return builder.build();
}

function dictValueParserTokenUpdateContent(): DictionaryValue<TokenUpdateContent> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeTokenUpdateContent(src)).endCell());
      },
      parse: (src) => {
          return loadTokenUpdateContent(src.loadRef().beginParse());
      }
  }
}

export type ProvideWalletAddress = {
  $$type: 'ProvideWalletAddress';
  query_id: bigint;
  owner_address: Address;
  include_address: boolean;
}

export function storeProvideWalletAddress(src: ProvideWalletAddress) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(745978227, 32);
      b_0.storeUint(src.query_id, 64);
      b_0.storeAddress(src.owner_address);
      b_0.storeBit(src.include_address);
  };
}

export function loadProvideWalletAddress(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 745978227) { throw Error('Invalid prefix'); }
  let _query_id = sc_0.loadUintBig(64);
  let _owner_address = sc_0.loadAddress();
  let _include_address = sc_0.loadBit();
  return { $$type: 'ProvideWalletAddress' as const, query_id: _query_id, owner_address: _owner_address, include_address: _include_address };
}

function loadTupleProvideWalletAddress(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _owner_address = source.readAddress();
  let _include_address = source.readBoolean();
  return { $$type: 'ProvideWalletAddress' as const, query_id: _query_id, owner_address: _owner_address, include_address: _include_address };
}

function loadGetterTupleProvideWalletAddress(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _owner_address = source.readAddress();
  let _include_address = source.readBoolean();
  return { $$type: 'ProvideWalletAddress' as const, query_id: _query_id, owner_address: _owner_address, include_address: _include_address };
}

function storeTupleProvideWalletAddress(source: ProvideWalletAddress) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  builder.writeAddress(source.owner_address);
  builder.writeBoolean(source.include_address);
  return builder.build();
}

function dictValueParserProvideWalletAddress(): DictionaryValue<ProvideWalletAddress> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeProvideWalletAddress(src)).endCell());
      },
      parse: (src) => {
          return loadProvideWalletAddress(src.loadRef().beginParse());
      }
  }
}

export type TakeWalletAddress = {
  $$type: 'TakeWalletAddress';
  query_id: bigint;
  wallet_address: Address;
  owner_address: Slice;
}

export function storeTakeWalletAddress(src: TakeWalletAddress) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(3513996288, 32);
      b_0.storeUint(src.query_id, 64);
      b_0.storeAddress(src.wallet_address);
      b_0.storeBuilder(src.owner_address.asBuilder());
  };
}

export function loadTakeWalletAddress(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 3513996288) { throw Error('Invalid prefix'); }
  let _query_id = sc_0.loadUintBig(64);
  let _wallet_address = sc_0.loadAddress();
  let _owner_address = sc_0;
  return { $$type: 'TakeWalletAddress' as const, query_id: _query_id, wallet_address: _wallet_address, owner_address: _owner_address };
}

function loadTupleTakeWalletAddress(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _wallet_address = source.readAddress();
  let _owner_address = source.readCell().asSlice();
  return { $$type: 'TakeWalletAddress' as const, query_id: _query_id, wallet_address: _wallet_address, owner_address: _owner_address };
}

function loadGetterTupleTakeWalletAddress(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _wallet_address = source.readAddress();
  let _owner_address = source.readCell().asSlice();
  return { $$type: 'TakeWalletAddress' as const, query_id: _query_id, wallet_address: _wallet_address, owner_address: _owner_address };
}

function storeTupleTakeWalletAddress(source: TakeWalletAddress) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  builder.writeAddress(source.wallet_address);
  builder.writeSlice(source.owner_address.asCell());
  return builder.build();
}

function dictValueParserTakeWalletAddress(): DictionaryValue<TakeWalletAddress> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeTakeWalletAddress(src)).endCell());
      },
      parse: (src) => {
          return loadTakeWalletAddress(src.loadRef().beginParse());
      }
  }
}

export type Mint = {
  $$type: 'Mint';
  amount: bigint;
  receiver: Address;
}

export function storeMint(src: Mint) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(4235234258, 32);
      b_0.storeInt(src.amount, 257);
      b_0.storeAddress(src.receiver);
  };
}

export function loadMint(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 4235234258) { throw Error('Invalid prefix'); }
  let _amount = sc_0.loadIntBig(257);
  let _receiver = sc_0.loadAddress();
  return { $$type: 'Mint' as const, amount: _amount, receiver: _receiver };
}

function loadTupleMint(source: TupleReader) {
  let _amount = source.readBigNumber();
  let _receiver = source.readAddress();
  return { $$type: 'Mint' as const, amount: _amount, receiver: _receiver };
}

function loadGetterTupleMint(source: TupleReader) {
  let _amount = source.readBigNumber();
  let _receiver = source.readAddress();
  return { $$type: 'Mint' as const, amount: _amount, receiver: _receiver };
}

function storeTupleMint(source: Mint) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.amount);
  builder.writeAddress(source.receiver);
  return builder.build();
}

function dictValueParserMint(): DictionaryValue<Mint> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMint(src)).endCell());
      },
      parse: (src) => {
          return loadMint(src.loadRef().beginParse());
      }
  }
}

export type SampleJetton$Data = {
  $$type: 'SampleJetton$Data';
  total_supply: bigint;
  owner: Address;
  content: Cell;
  mintable: boolean;
  max_supply: bigint;
}

export function storeSampleJetton$Data(src: SampleJetton$Data) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeCoins(src.total_supply);
      b_0.storeAddress(src.owner);
      b_0.storeRef(src.content);
      b_0.storeBit(src.mintable);
      b_0.storeCoins(src.max_supply);
  };
}

export function loadSampleJetton$Data(slice: Slice) {
  let sc_0 = slice;
  let _total_supply = sc_0.loadCoins();
  let _owner = sc_0.loadAddress();
  let _content = sc_0.loadRef();
  let _mintable = sc_0.loadBit();
  let _max_supply = sc_0.loadCoins();
  return { $$type: 'SampleJetton$Data' as const, total_supply: _total_supply, owner: _owner, content: _content, mintable: _mintable, max_supply: _max_supply };
}

function loadTupleSampleJetton$Data(source: TupleReader) {
  let _total_supply = source.readBigNumber();
  let _owner = source.readAddress();
  let _content = source.readCell();
  let _mintable = source.readBoolean();
  let _max_supply = source.readBigNumber();
  return { $$type: 'SampleJetton$Data' as const, total_supply: _total_supply, owner: _owner, content: _content, mintable: _mintable, max_supply: _max_supply };
}

function loadGetterTupleSampleJetton$Data(source: TupleReader) {
  let _total_supply = source.readBigNumber();
  let _owner = source.readAddress();
  let _content = source.readCell();
  let _mintable = source.readBoolean();
  let _max_supply = source.readBigNumber();
  return { $$type: 'SampleJetton$Data' as const, total_supply: _total_supply, owner: _owner, content: _content, mintable: _mintable, max_supply: _max_supply };
}

function storeTupleSampleJetton$Data(source: SampleJetton$Data) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.total_supply);
  builder.writeAddress(source.owner);
  builder.writeCell(source.content);
  builder.writeBoolean(source.mintable);
  builder.writeNumber(source.max_supply);
  return builder.build();
}

function dictValueParserSampleJetton$Data(): DictionaryValue<SampleJetton$Data> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeSampleJetton$Data(src)).endCell());
      },
      parse: (src) => {
          return loadSampleJetton$Data(src.loadRef().beginParse());
      }
  }
}

export type MsgSubStake = {
  $$type: 'MsgSubStake';
  amount: bigint;
  stakeTime: bigint;
  minEndTime: bigint;
  info: Slice;
}

export function storeMsgSubStake(src: MsgSubStake) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(4076839881, 32);
      b_0.storeCoins(src.amount);
      b_0.storeUint(src.stakeTime, 32);
      b_0.storeUint(src.minEndTime, 32);
      b_0.storeBuilder(src.info.asBuilder());
  };
}

export function loadMsgSubStake(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 4076839881) { throw Error('Invalid prefix'); }
  let _amount = sc_0.loadCoins();
  let _stakeTime = sc_0.loadUintBig(32);
  let _minEndTime = sc_0.loadUintBig(32);
  let _info = sc_0;
  return { $$type: 'MsgSubStake' as const, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, info: _info };
}

function loadTupleMsgSubStake(source: TupleReader) {
  let _amount = source.readBigNumber();
  let _stakeTime = source.readBigNumber();
  let _minEndTime = source.readBigNumber();
  let _info = source.readCell().asSlice();
  return { $$type: 'MsgSubStake' as const, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, info: _info };
}

function loadGetterTupleMsgSubStake(source: TupleReader) {
  let _amount = source.readBigNumber();
  let _stakeTime = source.readBigNumber();
  let _minEndTime = source.readBigNumber();
  let _info = source.readCell().asSlice();
  return { $$type: 'MsgSubStake' as const, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, info: _info };
}

function storeTupleMsgSubStake(source: MsgSubStake) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.amount);
  builder.writeNumber(source.stakeTime);
  builder.writeNumber(source.minEndTime);
  builder.writeSlice(source.info.asCell());
  return builder.build();
}

function dictValueParserMsgSubStake(): DictionaryValue<MsgSubStake> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMsgSubStake(src)).endCell());
      },
      parse: (src) => {
          return loadMsgSubStake(src.loadRef().beginParse());
      }
  }
}

export type MsgStakeBack = {
  $$type: 'MsgStakeBack';
  amount: bigint;
  fromAddr: Address;
}

export function storeMsgStakeBack(src: MsgStakeBack) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(1090197672, 32);
      b_0.storeCoins(src.amount);
      b_0.storeAddress(src.fromAddr);
  };
}

export function loadMsgStakeBack(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 1090197672) { throw Error('Invalid prefix'); }
  let _amount = sc_0.loadCoins();
  let _fromAddr = sc_0.loadAddress();
  return { $$type: 'MsgStakeBack' as const, amount: _amount, fromAddr: _fromAddr };
}

function loadTupleMsgStakeBack(source: TupleReader) {
  let _amount = source.readBigNumber();
  let _fromAddr = source.readAddress();
  return { $$type: 'MsgStakeBack' as const, amount: _amount, fromAddr: _fromAddr };
}

function loadGetterTupleMsgStakeBack(source: TupleReader) {
  let _amount = source.readBigNumber();
  let _fromAddr = source.readAddress();
  return { $$type: 'MsgStakeBack' as const, amount: _amount, fromAddr: _fromAddr };
}

function storeTupleMsgStakeBack(source: MsgStakeBack) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.amount);
  builder.writeAddress(source.fromAddr);
  return builder.build();
}

function dictValueParserMsgStakeBack(): DictionaryValue<MsgStakeBack> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMsgStakeBack(src)).endCell());
      },
      parse: (src) => {
          return loadMsgStakeBack(src.loadRef().beginParse());
      }
  }
}

export type MsgWithdraw = {
  $$type: 'MsgWithdraw';
  amount: bigint;
  fromAddr: Address;
}

export function storeMsgWithdraw(src: MsgWithdraw) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(2917250058, 32);
      b_0.storeCoins(src.amount);
      b_0.storeAddress(src.fromAddr);
  };
}

export function loadMsgWithdraw(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2917250058) { throw Error('Invalid prefix'); }
  let _amount = sc_0.loadCoins();
  let _fromAddr = sc_0.loadAddress();
  return { $$type: 'MsgWithdraw' as const, amount: _amount, fromAddr: _fromAddr };
}

function loadTupleMsgWithdraw(source: TupleReader) {
  let _amount = source.readBigNumber();
  let _fromAddr = source.readAddress();
  return { $$type: 'MsgWithdraw' as const, amount: _amount, fromAddr: _fromAddr };
}

function loadGetterTupleMsgWithdraw(source: TupleReader) {
  let _amount = source.readBigNumber();
  let _fromAddr = source.readAddress();
  return { $$type: 'MsgWithdraw' as const, amount: _amount, fromAddr: _fromAddr };
}

function storeTupleMsgWithdraw(source: MsgWithdraw) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.amount);
  builder.writeAddress(source.fromAddr);
  return builder.build();
}

function dictValueParserMsgWithdraw(): DictionaryValue<MsgWithdraw> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMsgWithdraw(src)).endCell());
      },
      parse: (src) => {
          return loadMsgWithdraw(src.loadRef().beginParse());
      }
  }
}

export type MsgSetStart = {
  $$type: 'MsgSetStart';
  bStart: bigint;
  startTime: bigint;
  endTime: bigint;
  jettonWallet: Address;
}

export function storeMsgSetStart(src: MsgSetStart) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(722639466, 32);
      b_0.storeUint(src.bStart, 32);
      b_0.storeUint(src.startTime, 32);
      b_0.storeUint(src.endTime, 32);
      b_0.storeAddress(src.jettonWallet);
  };
}

export function loadMsgSetStart(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 722639466) { throw Error('Invalid prefix'); }
  let _bStart = sc_0.loadUintBig(32);
  let _startTime = sc_0.loadUintBig(32);
  let _endTime = sc_0.loadUintBig(32);
  let _jettonWallet = sc_0.loadAddress();
  return { $$type: 'MsgSetStart' as const, bStart: _bStart, startTime: _startTime, endTime: _endTime, jettonWallet: _jettonWallet };
}

function loadTupleMsgSetStart(source: TupleReader) {
  let _bStart = source.readBigNumber();
  let _startTime = source.readBigNumber();
  let _endTime = source.readBigNumber();
  let _jettonWallet = source.readAddress();
  return { $$type: 'MsgSetStart' as const, bStart: _bStart, startTime: _startTime, endTime: _endTime, jettonWallet: _jettonWallet };
}

function loadGetterTupleMsgSetStart(source: TupleReader) {
  let _bStart = source.readBigNumber();
  let _startTime = source.readBigNumber();
  let _endTime = source.readBigNumber();
  let _jettonWallet = source.readAddress();
  return { $$type: 'MsgSetStart' as const, bStart: _bStart, startTime: _startTime, endTime: _endTime, jettonWallet: _jettonWallet };
}

function storeTupleMsgSetStart(source: MsgSetStart) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.bStart);
  builder.writeNumber(source.startTime);
  builder.writeNumber(source.endTime);
  builder.writeAddress(source.jettonWallet);
  return builder.build();
}

function dictValueParserMsgSetStart(): DictionaryValue<MsgSetStart> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMsgSetStart(src)).endCell());
      },
      parse: (src) => {
          return loadMsgSetStart(src.loadRef().beginParse());
      }
  }
}

export type MsgSysSet = {
  $$type: 'MsgSysSet';
  bPause: boolean;
  bAllowUserWithdraw: boolean;
}

export function storeMsgSysSet(src: MsgSysSet) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(2882795024, 32);
      b_0.storeBit(src.bPause);
      b_0.storeBit(src.bAllowUserWithdraw);
  };
}

export function loadMsgSysSet(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2882795024) { throw Error('Invalid prefix'); }
  let _bPause = sc_0.loadBit();
  let _bAllowUserWithdraw = sc_0.loadBit();
  return { $$type: 'MsgSysSet' as const, bPause: _bPause, bAllowUserWithdraw: _bAllowUserWithdraw };
}

function loadTupleMsgSysSet(source: TupleReader) {
  let _bPause = source.readBoolean();
  let _bAllowUserWithdraw = source.readBoolean();
  return { $$type: 'MsgSysSet' as const, bPause: _bPause, bAllowUserWithdraw: _bAllowUserWithdraw };
}

function loadGetterTupleMsgSysSet(source: TupleReader) {
  let _bPause = source.readBoolean();
  let _bAllowUserWithdraw = source.readBoolean();
  return { $$type: 'MsgSysSet' as const, bPause: _bPause, bAllowUserWithdraw: _bAllowUserWithdraw };
}

function storeTupleMsgSysSet(source: MsgSysSet) {
  let builder = new TupleBuilder();
  builder.writeBoolean(source.bPause);
  builder.writeBoolean(source.bAllowUserWithdraw);
  return builder.build();
}

function dictValueParserMsgSysSet(): DictionaryValue<MsgSysSet> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMsgSysSet(src)).endCell());
      },
      parse: (src) => {
          return loadMsgSysSet(src.loadRef().beginParse());
      }
  }
}

export type MsgGasSet = {
  $$type: 'MsgGasSet';
  minTonForStorage: bigint;
  gasConsumption: bigint;
}

export function storeMsgGasSet(src: MsgGasSet) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(2482711856, 32);
      b_0.storeCoins(src.minTonForStorage);
      b_0.storeCoins(src.gasConsumption);
  };
}

export function loadMsgGasSet(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2482711856) { throw Error('Invalid prefix'); }
  let _minTonForStorage = sc_0.loadCoins();
  let _gasConsumption = sc_0.loadCoins();
  return { $$type: 'MsgGasSet' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function loadTupleMsgGasSet(source: TupleReader) {
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  return { $$type: 'MsgGasSet' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function loadGetterTupleMsgGasSet(source: TupleReader) {
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  return { $$type: 'MsgGasSet' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function storeTupleMsgGasSet(source: MsgGasSet) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.minTonForStorage);
  builder.writeNumber(source.gasConsumption);
  return builder.build();
}

function dictValueParserMsgGasSet(): DictionaryValue<MsgGasSet> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMsgGasSet(src)).endCell());
      },
      parse: (src) => {
          return loadMsgGasSet(src.loadRef().beginParse());
      }
  }
}

export type MsgGasSetSub = {
  $$type: 'MsgGasSetSub';
  addr: Address;
  minTonForStorage: bigint;
  gasConsumption: bigint;
}

export function storeMsgGasSetSub(src: MsgGasSetSub) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(277599663, 32);
      b_0.storeAddress(src.addr);
      b_0.storeCoins(src.minTonForStorage);
      b_0.storeCoins(src.gasConsumption);
  };
}

export function loadMsgGasSetSub(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 277599663) { throw Error('Invalid prefix'); }
  let _addr = sc_0.loadAddress();
  let _minTonForStorage = sc_0.loadCoins();
  let _gasConsumption = sc_0.loadCoins();
  return { $$type: 'MsgGasSetSub' as const, addr: _addr, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function loadTupleMsgGasSetSub(source: TupleReader) {
  let _addr = source.readAddress();
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  return { $$type: 'MsgGasSetSub' as const, addr: _addr, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function loadGetterTupleMsgGasSetSub(source: TupleReader) {
  let _addr = source.readAddress();
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  return { $$type: 'MsgGasSetSub' as const, addr: _addr, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function storeTupleMsgGasSetSub(source: MsgGasSetSub) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.addr);
  builder.writeNumber(source.minTonForStorage);
  builder.writeNumber(source.gasConsumption);
  return builder.build();
}

function dictValueParserMsgGasSetSub(): DictionaryValue<MsgGasSetSub> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMsgGasSetSub(src)).endCell());
      },
      parse: (src) => {
          return loadMsgGasSetSub(src.loadRef().beginParse());
      }
  }
}

export type StakeData = {
  $$type: 'StakeData';
  sumNum: bigint;
  sumStakeAmount: bigint;
  lastStakeAmount: bigint;
  minStakeTime: bigint;
  bStart: boolean;
  startTime: bigint;
  endTime: bigint;
  bPause: boolean;
  minTonForStorage: bigint;
  gasConsumption: bigint;
  jettonWallet: Address;
}

export function storeStakeData(src: StakeData) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(src.sumNum, 64);
      b_0.storeCoins(src.sumStakeAmount);
      b_0.storeCoins(src.lastStakeAmount);
      b_0.storeUint(src.minStakeTime, 32);
      b_0.storeBit(src.bStart);
      b_0.storeUint(src.startTime, 32);
      b_0.storeUint(src.endTime, 32);
      b_0.storeBit(src.bPause);
      b_0.storeCoins(src.minTonForStorage);
      b_0.storeCoins(src.gasConsumption);
      b_0.storeAddress(src.jettonWallet);
  };
}

export function loadStakeData(slice: Slice) {
  let sc_0 = slice;
  let _sumNum = sc_0.loadUintBig(64);
  let _sumStakeAmount = sc_0.loadCoins();
  let _lastStakeAmount = sc_0.loadCoins();
  let _minStakeTime = sc_0.loadUintBig(32);
  let _bStart = sc_0.loadBit();
  let _startTime = sc_0.loadUintBig(32);
  let _endTime = sc_0.loadUintBig(32);
  let _bPause = sc_0.loadBit();
  let _minTonForStorage = sc_0.loadCoins();
  let _gasConsumption = sc_0.loadCoins();
  let _jettonWallet = sc_0.loadAddress();
  return { $$type: 'StakeData' as const, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, minStakeTime: _minStakeTime, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, jettonWallet: _jettonWallet };
}

function loadTupleStakeData(source: TupleReader) {
  let _sumNum = source.readBigNumber();
  let _sumStakeAmount = source.readBigNumber();
  let _lastStakeAmount = source.readBigNumber();
  let _minStakeTime = source.readBigNumber();
  let _bStart = source.readBoolean();
  let _startTime = source.readBigNumber();
  let _endTime = source.readBigNumber();
  let _bPause = source.readBoolean();
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  let _jettonWallet = source.readAddress();
  return { $$type: 'StakeData' as const, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, minStakeTime: _minStakeTime, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, jettonWallet: _jettonWallet };
}

function loadGetterTupleStakeData(source: TupleReader) {
  let _sumNum = source.readBigNumber();
  let _sumStakeAmount = source.readBigNumber();
  let _lastStakeAmount = source.readBigNumber();
  let _minStakeTime = source.readBigNumber();
  let _bStart = source.readBoolean();
  let _startTime = source.readBigNumber();
  let _endTime = source.readBigNumber();
  let _bPause = source.readBoolean();
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  let _jettonWallet = source.readAddress();
  return { $$type: 'StakeData' as const, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, minStakeTime: _minStakeTime, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, jettonWallet: _jettonWallet };
}

function storeTupleStakeData(source: StakeData) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.sumNum);
  builder.writeNumber(source.sumStakeAmount);
  builder.writeNumber(source.lastStakeAmount);
  builder.writeNumber(source.minStakeTime);
  builder.writeBoolean(source.bStart);
  builder.writeNumber(source.startTime);
  builder.writeNumber(source.endTime);
  builder.writeBoolean(source.bPause);
  builder.writeNumber(source.minTonForStorage);
  builder.writeNumber(source.gasConsumption);
  builder.writeAddress(source.jettonWallet);
  return builder.build();
}

function dictValueParserStakeData(): DictionaryValue<StakeData> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeStakeData(src)).endCell());
      },
      parse: (src) => {
          return loadStakeData(src.loadRef().beginParse());
      }
  }
}

export type MsgStakeAddrWidthdwaw = {
  $$type: 'MsgStakeAddrWidthdwaw';
  amount: bigint;
  addr: Address;
}

export function storeMsgStakeAddrWidthdwaw(src: MsgStakeAddrWidthdwaw) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(4257631525, 32);
      b_0.storeCoins(src.amount);
      b_0.storeAddress(src.addr);
  };
}

export function loadMsgStakeAddrWidthdwaw(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 4257631525) { throw Error('Invalid prefix'); }
  let _amount = sc_0.loadCoins();
  let _addr = sc_0.loadAddress();
  return { $$type: 'MsgStakeAddrWidthdwaw' as const, amount: _amount, addr: _addr };
}

function loadTupleMsgStakeAddrWidthdwaw(source: TupleReader) {
  let _amount = source.readBigNumber();
  let _addr = source.readAddress();
  return { $$type: 'MsgStakeAddrWidthdwaw' as const, amount: _amount, addr: _addr };
}

function loadGetterTupleMsgStakeAddrWidthdwaw(source: TupleReader) {
  let _amount = source.readBigNumber();
  let _addr = source.readAddress();
  return { $$type: 'MsgStakeAddrWidthdwaw' as const, amount: _amount, addr: _addr };
}

function storeTupleMsgStakeAddrWidthdwaw(source: MsgStakeAddrWidthdwaw) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.amount);
  builder.writeAddress(source.addr);
  return builder.build();
}

function dictValueParserMsgStakeAddrWidthdwaw(): DictionaryValue<MsgStakeAddrWidthdwaw> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMsgStakeAddrWidthdwaw(src)).endCell());
      },
      parse: (src) => {
          return loadMsgStakeAddrWidthdwaw(src.loadRef().beginParse());
      }
  }
}

export type MsgStakeAddrDel = {
  $$type: 'MsgStakeAddrDel';
  addr: Address;
}

export function storeMsgStakeAddrDel(src: MsgStakeAddrDel) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(649170051, 32);
      b_0.storeAddress(src.addr);
  };
}

export function loadMsgStakeAddrDel(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 649170051) { throw Error('Invalid prefix'); }
  let _addr = sc_0.loadAddress();
  return { $$type: 'MsgStakeAddrDel' as const, addr: _addr };
}

function loadTupleMsgStakeAddrDel(source: TupleReader) {
  let _addr = source.readAddress();
  return { $$type: 'MsgStakeAddrDel' as const, addr: _addr };
}

function loadGetterTupleMsgStakeAddrDel(source: TupleReader) {
  let _addr = source.readAddress();
  return { $$type: 'MsgStakeAddrDel' as const, addr: _addr };
}

function storeTupleMsgStakeAddrDel(source: MsgStakeAddrDel) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.addr);
  return builder.build();
}

function dictValueParserMsgStakeAddrDel(): DictionaryValue<MsgStakeAddrDel> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMsgStakeAddrDel(src)).endCell());
      },
      parse: (src) => {
          return loadMsgStakeAddrDel(src.loadRef().beginParse());
      }
  }
}

export type MsgSubStakeAddrDel = {
  $$type: 'MsgSubStakeAddrDel';
  addr: Address;
}

export function storeMsgSubStakeAddrDel(src: MsgSubStakeAddrDel) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeUint(3160517852, 32);
      b_0.storeAddress(src.addr);
  };
}

export function loadMsgSubStakeAddrDel(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 3160517852) { throw Error('Invalid prefix'); }
  let _addr = sc_0.loadAddress();
  return { $$type: 'MsgSubStakeAddrDel' as const, addr: _addr };
}

function loadTupleMsgSubStakeAddrDel(source: TupleReader) {
  let _addr = source.readAddress();
  return { $$type: 'MsgSubStakeAddrDel' as const, addr: _addr };
}

function loadGetterTupleMsgSubStakeAddrDel(source: TupleReader) {
  let _addr = source.readAddress();
  return { $$type: 'MsgSubStakeAddrDel' as const, addr: _addr };
}

function storeTupleMsgSubStakeAddrDel(source: MsgSubStakeAddrDel) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.addr);
  return builder.build();
}

function dictValueParserMsgSubStakeAddrDel(): DictionaryValue<MsgSubStakeAddrDel> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeMsgSubStakeAddrDel(src)).endCell());
      },
      parse: (src) => {
          return loadMsgSubStakeAddrDel(src.loadRef().beginParse());
      }
  }
}

export type StakeJettonContract$Data = {
  $$type: 'StakeJettonContract$Data';
  defId: bigint;
  owner: Address;
  jettonWallet: Address | null;
  minTonForStorage: bigint;
  gasConsumption: bigint;
  sumNum: bigint;
  sumStakeAmount: bigint;
  lastStakeAmount: bigint;
  bStart: boolean;
  startTime: bigint;
  endTime: bigint;
  bPause: boolean;
}

export function storeStakeJettonContract$Data(src: StakeJettonContract$Data) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeInt(src.defId, 257);
      b_0.storeAddress(src.owner);
      b_0.storeAddress(src.jettonWallet);
      let b_1 = new Builder();
      b_1.storeInt(src.minTonForStorage, 257);
      b_1.storeInt(src.gasConsumption, 257);
      b_1.storeUint(src.sumNum, 64);
      b_1.storeCoins(src.sumStakeAmount);
      b_1.storeCoins(src.lastStakeAmount);
      b_1.storeBit(src.bStart);
      b_1.storeUint(src.startTime, 32);
      b_1.storeUint(src.endTime, 32);
      b_1.storeBit(src.bPause);
      b_0.storeRef(b_1.endCell());
  };
}

export function loadStakeJettonContract$Data(slice: Slice) {
  let sc_0 = slice;
  let _defId = sc_0.loadIntBig(257);
  let _owner = sc_0.loadAddress();
  let _jettonWallet = sc_0.loadMaybeAddress();
  let sc_1 = sc_0.loadRef().beginParse();
  let _minTonForStorage = sc_1.loadIntBig(257);
  let _gasConsumption = sc_1.loadIntBig(257);
  let _sumNum = sc_1.loadUintBig(64);
  let _sumStakeAmount = sc_1.loadCoins();
  let _lastStakeAmount = sc_1.loadCoins();
  let _bStart = sc_1.loadBit();
  let _startTime = sc_1.loadUintBig(32);
  let _endTime = sc_1.loadUintBig(32);
  let _bPause = sc_1.loadBit();
  return { $$type: 'StakeJettonContract$Data' as const, defId: _defId, owner: _owner, jettonWallet: _jettonWallet, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause };
}

function loadTupleStakeJettonContract$Data(source: TupleReader) {
  let _defId = source.readBigNumber();
  let _owner = source.readAddress();
  let _jettonWallet = source.readAddressOpt();
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  let _sumNum = source.readBigNumber();
  let _sumStakeAmount = source.readBigNumber();
  let _lastStakeAmount = source.readBigNumber();
  let _bStart = source.readBoolean();
  let _startTime = source.readBigNumber();
  let _endTime = source.readBigNumber();
  let _bPause = source.readBoolean();
  return { $$type: 'StakeJettonContract$Data' as const, defId: _defId, owner: _owner, jettonWallet: _jettonWallet, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause };
}

function loadGetterTupleStakeJettonContract$Data(source: TupleReader) {
  let _defId = source.readBigNumber();
  let _owner = source.readAddress();
  let _jettonWallet = source.readAddressOpt();
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  let _sumNum = source.readBigNumber();
  let _sumStakeAmount = source.readBigNumber();
  let _lastStakeAmount = source.readBigNumber();
  let _bStart = source.readBoolean();
  let _startTime = source.readBigNumber();
  let _endTime = source.readBigNumber();
  let _bPause = source.readBoolean();
  return { $$type: 'StakeJettonContract$Data' as const, defId: _defId, owner: _owner, jettonWallet: _jettonWallet, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause };
}

function storeTupleStakeJettonContract$Data(source: StakeJettonContract$Data) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.defId);
  builder.writeAddress(source.owner);
  builder.writeAddress(source.jettonWallet);
  builder.writeNumber(source.minTonForStorage);
  builder.writeNumber(source.gasConsumption);
  builder.writeNumber(source.sumNum);
  builder.writeNumber(source.sumStakeAmount);
  builder.writeNumber(source.lastStakeAmount);
  builder.writeBoolean(source.bStart);
  builder.writeNumber(source.startTime);
  builder.writeNumber(source.endTime);
  builder.writeBoolean(source.bPause);
  return builder.build();
}

function dictValueParserStakeJettonContract$Data(): DictionaryValue<StakeJettonContract$Data> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeStakeJettonContract$Data(src)).endCell());
      },
      parse: (src) => {
          return loadStakeJettonContract$Data(src.loadRef().beginParse());
      }
  }
}

export type StakeDataAddress = {
  $$type: 'StakeDataAddress';
  stakeAddress: Address;
  owner: Address;
  amount: bigint;
  stakeTime: bigint;
  minEndTime: bigint;
  bStake: boolean;
  bExit: boolean;
  minTonForStorage: bigint;
  gasConsumption: bigint;
  info: Slice;
}

export function storeStakeDataAddress(src: StakeDataAddress) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeAddress(src.stakeAddress);
      b_0.storeAddress(src.owner);
      b_0.storeCoins(src.amount);
      b_0.storeUint(src.stakeTime, 32);
      b_0.storeUint(src.minEndTime, 32);
      b_0.storeBit(src.bStake);
      b_0.storeBit(src.bExit);
      b_0.storeCoins(src.minTonForStorage);
      b_0.storeCoins(src.gasConsumption);
      b_0.storeBuilder(src.info.asBuilder());
  };
}

export function loadStakeDataAddress(slice: Slice) {
  let sc_0 = slice;
  let _stakeAddress = sc_0.loadAddress();
  let _owner = sc_0.loadAddress();
  let _amount = sc_0.loadCoins();
  let _stakeTime = sc_0.loadUintBig(32);
  let _minEndTime = sc_0.loadUintBig(32);
  let _bStake = sc_0.loadBit();
  let _bExit = sc_0.loadBit();
  let _minTonForStorage = sc_0.loadCoins();
  let _gasConsumption = sc_0.loadCoins();
  let _info = sc_0;
  return { $$type: 'StakeDataAddress' as const, stakeAddress: _stakeAddress, owner: _owner, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, info: _info };
}

function loadTupleStakeDataAddress(source: TupleReader) {
  let _stakeAddress = source.readAddress();
  let _owner = source.readAddress();
  let _amount = source.readBigNumber();
  let _stakeTime = source.readBigNumber();
  let _minEndTime = source.readBigNumber();
  let _bStake = source.readBoolean();
  let _bExit = source.readBoolean();
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  let _info = source.readCell().asSlice();
  return { $$type: 'StakeDataAddress' as const, stakeAddress: _stakeAddress, owner: _owner, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, info: _info };
}

function loadGetterTupleStakeDataAddress(source: TupleReader) {
  let _stakeAddress = source.readAddress();
  let _owner = source.readAddress();
  let _amount = source.readBigNumber();
  let _stakeTime = source.readBigNumber();
  let _minEndTime = source.readBigNumber();
  let _bStake = source.readBoolean();
  let _bExit = source.readBoolean();
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  let _info = source.readCell().asSlice();
  return { $$type: 'StakeDataAddress' as const, stakeAddress: _stakeAddress, owner: _owner, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, info: _info };
}

function storeTupleStakeDataAddress(source: StakeDataAddress) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.stakeAddress);
  builder.writeAddress(source.owner);
  builder.writeNumber(source.amount);
  builder.writeNumber(source.stakeTime);
  builder.writeNumber(source.minEndTime);
  builder.writeBoolean(source.bStake);
  builder.writeBoolean(source.bExit);
  builder.writeNumber(source.minTonForStorage);
  builder.writeNumber(source.gasConsumption);
  builder.writeSlice(source.info.asCell());
  return builder.build();
}

function dictValueParserStakeDataAddress(): DictionaryValue<StakeDataAddress> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeStakeDataAddress(src)).endCell());
      },
      parse: (src) => {
          return loadStakeDataAddress(src.loadRef().beginParse());
      }
  }
}

export type StakeJettonSubContract$Data = {
  $$type: 'StakeJettonSubContract$Data';
  minTonForStorage: bigint;
  gasConsumption: bigint;
  amount: bigint;
  owner: Address;
  master: Address;
  stakeTime: bigint;
  minEndTime: bigint;
  bStake: boolean;
  bExit: boolean;
  info: Slice;
}

export function storeStakeJettonSubContract$Data(src: StakeJettonSubContract$Data) {
  return (builder: Builder) => {
      let b_0 = builder;
      b_0.storeInt(src.minTonForStorage, 257);
      b_0.storeInt(src.gasConsumption, 257);
      b_0.storeCoins(src.amount);
      b_0.storeAddress(src.owner);
      let b_1 = new Builder();
      b_1.storeAddress(src.master);
      b_1.storeUint(src.stakeTime, 32);
      b_1.storeUint(src.minEndTime, 32);
      b_1.storeBit(src.bStake);
      b_1.storeBit(src.bExit);
      b_1.storeBuilder(src.info.asBuilder());
      b_0.storeRef(b_1.endCell());
  };
}

export function loadStakeJettonSubContract$Data(slice: Slice) {
  let sc_0 = slice;
  let _minTonForStorage = sc_0.loadIntBig(257);
  let _gasConsumption = sc_0.loadIntBig(257);
  let _amount = sc_0.loadCoins();
  let _owner = sc_0.loadAddress();
  let sc_1 = sc_0.loadRef().beginParse();
  let _master = sc_1.loadAddress();
  let _stakeTime = sc_1.loadUintBig(32);
  let _minEndTime = sc_1.loadUintBig(32);
  let _bStake = sc_1.loadBit();
  let _bExit = sc_1.loadBit();
  let _info = sc_1;
  return { $$type: 'StakeJettonSubContract$Data' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, amount: _amount, owner: _owner, master: _master, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, info: _info };
}

function loadTupleStakeJettonSubContract$Data(source: TupleReader) {
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _owner = source.readAddress();
  let _master = source.readAddress();
  let _stakeTime = source.readBigNumber();
  let _minEndTime = source.readBigNumber();
  let _bStake = source.readBoolean();
  let _bExit = source.readBoolean();
  let _info = source.readCell().asSlice();
  return { $$type: 'StakeJettonSubContract$Data' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, amount: _amount, owner: _owner, master: _master, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, info: _info };
}

function loadGetterTupleStakeJettonSubContract$Data(source: TupleReader) {
  let _minTonForStorage = source.readBigNumber();
  let _gasConsumption = source.readBigNumber();
  let _amount = source.readBigNumber();
  let _owner = source.readAddress();
  let _master = source.readAddress();
  let _stakeTime = source.readBigNumber();
  let _minEndTime = source.readBigNumber();
  let _bStake = source.readBoolean();
  let _bExit = source.readBoolean();
  let _info = source.readCell().asSlice();
  return { $$type: 'StakeJettonSubContract$Data' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, amount: _amount, owner: _owner, master: _master, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, info: _info };
}

function storeTupleStakeJettonSubContract$Data(source: StakeJettonSubContract$Data) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.minTonForStorage);
  builder.writeNumber(source.gasConsumption);
  builder.writeNumber(source.amount);
  builder.writeAddress(source.owner);
  builder.writeAddress(source.master);
  builder.writeNumber(source.stakeTime);
  builder.writeNumber(source.minEndTime);
  builder.writeBoolean(source.bStake);
  builder.writeBoolean(source.bExit);
  builder.writeSlice(source.info.asCell());
  return builder.build();
}

function dictValueParserStakeJettonSubContract$Data(): DictionaryValue<StakeJettonSubContract$Data> {
  return {
      serialize: (src, builder) => {
          builder.storeRef(beginCell().store(storeStakeJettonSubContract$Data(src)).endCell());
      },
      parse: (src) => {
          return loadStakeJettonSubContract$Data(src.loadRef().beginParse());
      }
  }
}

type StakeJettonContract_init_args = {
  $$type: 'StakeJettonContract_init_args';
}

function initStakeJettonContract_init_args(src: StakeJettonContract_init_args) {
  return (builder: Builder) => {
      let b_0 = builder;
  };
}

async function StakeJettonContract_init() {
  const __code = Cell.fromBase64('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');
  const __system = Cell.fromBase64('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');
  let builder = beginCell();
  builder.storeRef(__system);
  builder.storeUint(0, 1);
  initStakeJettonContract_init_args({ $$type: 'StakeJettonContract_init_args' })(builder);
  const __data = builder.endCell();
  return { code: __code, data: __data };
}

const StakeJettonContract_errors: { [key: number]: { message: string } } = {
  2: { message: `Stack underflow` },
  3: { message: `Stack overflow` },
  4: { message: `Integer overflow` },
  5: { message: `Integer out of expected range` },
  6: { message: `Invalid opcode` },
  7: { message: `Type check error` },
  8: { message: `Cell overflow` },
  9: { message: `Cell underflow` },
  10: { message: `Dictionary error` },
  11: { message: `'Unknown' error` },
  12: { message: `Fatal error` },
  13: { message: `Out of gas error` },
  14: { message: `Virtualization error` },
  32: { message: `Action list is invalid` },
  33: { message: `Action list is too long` },
  34: { message: `Action is invalid or not supported` },
  35: { message: `Invalid source address in outbound message` },
  36: { message: `Invalid destination address in outbound message` },
  37: { message: `Not enough TON` },
  38: { message: `Not enough extra-currencies` },
  39: { message: `Outbound message does not fit into a cell after rewriting` },
  40: { message: `Cannot process a message` },
  41: { message: `Library reference is null` },
  42: { message: `Library change action error` },
  43: { message: `Exceeded maximum number of cells in the library or the maximum depth of the Merkle tree` },
  50: { message: `Account state size exceeded limits` },
  128: { message: `Null reference exception` },
  129: { message: `Invalid serialization prefix` },
  130: { message: `Invalid incoming message` },
  131: { message: `Constraints error` },
  132: { message: `Access denied` },
  133: { message: `Contract stopped` },
  134: { message: `Invalid argument` },
  135: { message: `Code of a contract was not found` },
  136: { message: `Invalid address` },
  137: { message: `Masterchain support is not enabled for this contract` },
  3688: { message: `Not mintable` },
  4429: { message: `Invalid sender` },
  7088: { message: `not exit` },
  12241: { message: `Max supply exceeded` },
  14009: { message: `wrong jetton wallet` },
  14534: { message: `Not owner` },
  16059: { message: `Invalid value` },
  18668: { message: `Can't Mint Anymore` },
  23951: { message: `Insufficient gas` },
  27294: { message: `not end!` },
  37670: { message: `already end` },
  41067: { message: `paused` },
  42708: { message: `Invalid sender!` },
  43422: { message: `Invalid value - Burn` },
  54649: { message: `need start` },
  57218: { message: `not enough value` },
  62972: { message: `Invalid balance` },
}

const StakeJettonContract_types: ABIType[] = [
  {"name":"StateInit","header":null,"fields":[{"name":"code","type":{"kind":"simple","type":"cell","optional":false}},{"name":"data","type":{"kind":"simple","type":"cell","optional":false}}]},
  {"name":"StdAddress","header":null,"fields":[{"name":"workchain","type":{"kind":"simple","type":"int","optional":false,"format":8}},{"name":"address","type":{"kind":"simple","type":"uint","optional":false,"format":256}}]},
  {"name":"VarAddress","header":null,"fields":[{"name":"workchain","type":{"kind":"simple","type":"int","optional":false,"format":32}},{"name":"address","type":{"kind":"simple","type":"slice","optional":false}}]},
  {"name":"Context","header":null,"fields":[{"name":"bounced","type":{"kind":"simple","type":"bool","optional":false}},{"name":"sender","type":{"kind":"simple","type":"address","optional":false}},{"name":"value","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"raw","type":{"kind":"simple","type":"slice","optional":false}}]},
  {"name":"SendParameters","header":null,"fields":[{"name":"bounce","type":{"kind":"simple","type":"bool","optional":false}},{"name":"to","type":{"kind":"simple","type":"address","optional":false}},{"name":"value","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"mode","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"body","type":{"kind":"simple","type":"cell","optional":true}},{"name":"code","type":{"kind":"simple","type":"cell","optional":true}},{"name":"data","type":{"kind":"simple","type":"cell","optional":true}}]},
  {"name":"Deploy","header":2490013878,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}}]},
  {"name":"DeployOk","header":2952335191,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}}]},
  {"name":"FactoryDeploy","header":1829761339,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"cashback","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"ChangeOwner","header":2174598809,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"newOwner","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"ChangeOwnerOk","header":846932810,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"newOwner","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"JettonDefaultWallet$Data","header":null,"fields":[{"name":"balance","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"master","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"JettonData","header":null,"fields":[{"name":"total_supply","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"mintable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"content","type":{"kind":"simple","type":"cell","optional":false}},{"name":"wallet_code","type":{"kind":"simple","type":"cell","optional":false}}]},
  {"name":"JettonWalletData","header":null,"fields":[{"name":"balance","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"master","type":{"kind":"simple","type":"address","optional":false}},{"name":"code","type":{"kind":"simple","type":"cell","optional":false}}]},
  {"name":"TokenTransfer","header":260734629,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"sender","type":{"kind":"simple","type":"address","optional":false}},{"name":"response_destination","type":{"kind":"simple","type":"address","optional":true}},{"name":"custom_payload","type":{"kind":"simple","type":"cell","optional":true}},{"name":"forward_ton_amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"forward_payload","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
  {"name":"TokenTransferInternal","header":395134233,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"from","type":{"kind":"simple","type":"address","optional":false}},{"name":"response_destination","type":{"kind":"simple","type":"address","optional":true}},{"name":"forward_ton_amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"forward_payload","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
  {"name":"TokenNotification","header":1935855772,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"from","type":{"kind":"simple","type":"address","optional":false}},{"name":"forward_payload","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
  {"name":"TokenBurn","header":1499400124,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"response_destination","type":{"kind":"simple","type":"address","optional":true}},{"name":"custom_payload","type":{"kind":"simple","type":"cell","optional":true}}]},
  {"name":"TokenBurnNotification","header":2078119902,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"sender","type":{"kind":"simple","type":"address","optional":false}},{"name":"response_destination","type":{"kind":"simple","type":"address","optional":true}}]},
  {"name":"TokenExcesses","header":3576854235,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}}]},
  {"name":"TokenUpdateContent","header":2937889386,"fields":[{"name":"content","type":{"kind":"simple","type":"cell","optional":false}}]},
  {"name":"ProvideWalletAddress","header":745978227,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"owner_address","type":{"kind":"simple","type":"address","optional":false}},{"name":"include_address","type":{"kind":"simple","type":"bool","optional":false}}]},
  {"name":"TakeWalletAddress","header":3513996288,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"wallet_address","type":{"kind":"simple","type":"address","optional":false}},{"name":"owner_address","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
  {"name":"Mint","header":4235234258,"fields":[{"name":"amount","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"receiver","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"SampleJetton$Data","header":null,"fields":[{"name":"total_supply","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"content","type":{"kind":"simple","type":"cell","optional":false}},{"name":"mintable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"max_supply","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}}]},
  {"name":"MsgSubStake","header":4076839881,"fields":[{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"stakeTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"minEndTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"info","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
  {"name":"MsgStakeBack","header":1090197672,"fields":[{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"fromAddr","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"MsgWithdraw","header":2917250058,"fields":[{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"fromAddr","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"MsgSetStart","header":722639466,"fields":[{"name":"bStart","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"startTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"endTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"jettonWallet","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"MsgSysSet","header":2882795024,"fields":[{"name":"bPause","type":{"kind":"simple","type":"bool","optional":false}},{"name":"bAllowUserWithdraw","type":{"kind":"simple","type":"bool","optional":false}}]},
  {"name":"MsgGasSet","header":2482711856,"fields":[{"name":"minTonForStorage","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"gasConsumption","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}}]},
  {"name":"MsgGasSetSub","header":277599663,"fields":[{"name":"addr","type":{"kind":"simple","type":"address","optional":false}},{"name":"minTonForStorage","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"gasConsumption","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}}]},
  {"name":"StakeData","header":null,"fields":[{"name":"sumNum","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"sumStakeAmount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"lastStakeAmount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"minStakeTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"bStart","type":{"kind":"simple","type":"bool","optional":false}},{"name":"startTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"endTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"bPause","type":{"kind":"simple","type":"bool","optional":false}},{"name":"minTonForStorage","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"gasConsumption","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"jettonWallet","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"MsgStakeAddrWidthdwaw","header":4257631525,"fields":[{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"addr","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"MsgStakeAddrDel","header":649170051,"fields":[{"name":"addr","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"MsgSubStakeAddrDel","header":3160517852,"fields":[{"name":"addr","type":{"kind":"simple","type":"address","optional":false}}]},
  {"name":"StakeJettonContract$Data","header":null,"fields":[{"name":"defId","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"jettonWallet","type":{"kind":"simple","type":"address","optional":true}},{"name":"minTonForStorage","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"gasConsumption","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"sumNum","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"sumStakeAmount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"lastStakeAmount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"bStart","type":{"kind":"simple","type":"bool","optional":false}},{"name":"startTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"endTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"bPause","type":{"kind":"simple","type":"bool","optional":false}}]},
  {"name":"StakeDataAddress","header":null,"fields":[{"name":"stakeAddress","type":{"kind":"simple","type":"address","optional":false}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"stakeTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"minEndTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"bStake","type":{"kind":"simple","type":"bool","optional":false}},{"name":"bExit","type":{"kind":"simple","type":"bool","optional":false}},{"name":"minTonForStorage","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"gasConsumption","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"info","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
  {"name":"StakeJettonSubContract$Data","header":null,"fields":[{"name":"minTonForStorage","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"gasConsumption","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"master","type":{"kind":"simple","type":"address","optional":false}},{"name":"stakeTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"minEndTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"bStake","type":{"kind":"simple","type":"bool","optional":false}},{"name":"bExit","type":{"kind":"simple","type":"bool","optional":false}},{"name":"info","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
]

const StakeJettonContract_getters: ABIGetter[] = [
  {"name":"balance","arguments":[],"returnType":{"kind":"simple","type":"int","optional":false,"format":257}},
  {"name":"timeNow","arguments":[],"returnType":{"kind":"simple","type":"int","optional":false,"format":257}},
  {"name":"getstakeSubContractAddressInit","arguments":[{"name":"address","type":{"kind":"simple","type":"address","optional":false}}],"returnType":{"kind":"simple","type":"StateInit","optional":false}},
  {"name":"getstakeSubContractAddress","arguments":[{"name":"owner","type":{"kind":"simple","type":"address","optional":false}}],"returnType":{"kind":"simple","type":"address","optional":false}},
  {"name":"getStakeData","arguments":[],"returnType":{"kind":"simple","type":"StakeData","optional":false}},
  {"name":"owner","arguments":[],"returnType":{"kind":"simple","type":"address","optional":false}},
]

export const StakeJettonContract_getterMapping: { [key: string]: string } = {
  'balance': 'getBalance',
  'timeNow': 'getTimeNow',
  'getstakeSubContractAddressInit': 'getGetstakeSubContractAddressInit',
  'getstakeSubContractAddress': 'getGetstakeSubContractAddress',
  'getStakeData': 'getGetStakeData',
  'owner': 'getOwner',
}

const StakeJettonContract_receivers: ABIReceiver[] = [
  {"receiver":"internal","message":{"kind":"empty"}},
  {"receiver":"internal","message":{"kind":"typed","type":"TokenNotification"}},
  {"receiver":"internal","message":{"kind":"typed","type":"MsgStakeBack"}},
  {"receiver":"internal","message":{"kind":"typed","type":"MsgSetStart"}},
  {"receiver":"internal","message":{"kind":"typed","type":"MsgGasSet"}},
  {"receiver":"internal","message":{"kind":"typed","type":"MsgGasSetSub"}},
  {"receiver":"internal","message":{"kind":"typed","type":"MsgStakeAddrWidthdwaw"}},
  {"receiver":"internal","message":{"kind":"typed","type":"MsgStakeAddrDel"}},
  {"receiver":"internal","message":{"kind":"text","text":"delThis"}},
  {"receiver":"internal","message":{"kind":"typed","type":"Deploy"}},
  {"receiver":"internal","message":{"kind":"typed","type":"ChangeOwner"}},
]

export class StakeJettonContract implements Contract {
  
  static async init() {
      return await StakeJettonContract_init();
  }
  
  static async fromInit() {
      const init = await StakeJettonContract_init();
      const address = contractAddress(0, init);
      return new StakeJettonContract(address, init);
  }
  
  static fromAddress(address: Address) {
      return new StakeJettonContract(address);
  }
  
  readonly address: Address; 
  readonly init?: { code: Cell, data: Cell };
  readonly abi: ContractABI = {
      types:  StakeJettonContract_types,
      getters: StakeJettonContract_getters,
      receivers: StakeJettonContract_receivers,
      errors: StakeJettonContract_errors,
  };
  
  private constructor(address: Address, init?: { code: Cell, data: Cell }) {
      this.address = address;
      this.init = init;
  }
  
  async send(provider: ContractProvider, via: Sender, args: { value: bigint, bounce?: boolean| null | undefined }, message: null | TokenNotification | MsgStakeBack | MsgSetStart | MsgGasSet | MsgGasSetSub | MsgStakeAddrWidthdwaw | MsgStakeAddrDel | 'delThis' | Deploy | ChangeOwner) {
      
      let body: Cell | null = null;
      if (message === null) {
          body = new Cell();
      }
      if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'TokenNotification') {
          body = beginCell().store(storeTokenNotification(message)).endCell();
      }
      if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'MsgStakeBack') {
          body = beginCell().store(storeMsgStakeBack(message)).endCell();
      }
      if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'MsgSetStart') {
          body = beginCell().store(storeMsgSetStart(message)).endCell();
      }
      if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'MsgGasSet') {
          body = beginCell().store(storeMsgGasSet(message)).endCell();
      }
      if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'MsgGasSetSub') {
          body = beginCell().store(storeMsgGasSetSub(message)).endCell();
      }
      if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'MsgStakeAddrWidthdwaw') {
          body = beginCell().store(storeMsgStakeAddrWidthdwaw(message)).endCell();
      }
      if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'MsgStakeAddrDel') {
          body = beginCell().store(storeMsgStakeAddrDel(message)).endCell();
      }
      if (message === 'delThis') {
          body = beginCell().storeUint(0, 32).storeStringTail(message).endCell();
      }
      if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'Deploy') {
          body = beginCell().store(storeDeploy(message)).endCell();
      }
      if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'ChangeOwner') {
          body = beginCell().store(storeChangeOwner(message)).endCell();
      }
      if (body === null) { throw new Error('Invalid message type'); }
      
      await provider.internal(via, { ...args, body: body });
      
  }
  
  async getBalance(provider: ContractProvider) {
      let builder = new TupleBuilder();
      let source = (await provider.get('balance', builder.build())).stack;
      let result = source.readBigNumber();
      return result;
  }
  
  async getTimeNow(provider: ContractProvider) {
      let builder = new TupleBuilder();
      let source = (await provider.get('timeNow', builder.build())).stack;
      let result = source.readBigNumber();
      return result;
  }
  
  async getGetstakeSubContractAddressInit(provider: ContractProvider, address: Address) {
      let builder = new TupleBuilder();
      builder.writeAddress(address);
      let source = (await provider.get('getstakeSubContractAddressInit', builder.build())).stack;
      const result = loadGetterTupleStateInit(source);
      return result;
  }
  
  async getGetstakeSubContractAddress(provider: ContractProvider, owner: Address) {
      let builder = new TupleBuilder();
      builder.writeAddress(owner);
      let source = (await provider.get('getstakeSubContractAddress', builder.build())).stack;
      let result = source.readAddress();
      return result;
  }
  
  async getGetStakeData(provider: ContractProvider) {
      let builder = new TupleBuilder();
      let source = (await provider.get('getStakeData', builder.build())).stack;
      const result = loadGetterTupleStakeData(source);
      return result;
  }
  
  async getOwner(provider: ContractProvider) {
      let builder = new TupleBuilder();
      let source = (await provider.get('owner', builder.build())).stack;
      let result = source.readAddress();
      return result;
  }
  
}
