import { createContext, useContext } from 'react';

const context = createContext({ id: '', loaderData: null, actionData: null });

export function useComponentData() {
  const { id, loaderData } = useContext(context);
  return loaderData?.['json'];
}

export function useComponentId() {
  const { id } = useContext(context);
  return id;
}

export function useComponentParams() {
  const { id } = useContext(context);
  return new URLSearchParams(id);
}

export function useComponentActionData() {
  const { actionData } = useContext(context);
  return actionData;
}

export function useComponentCatch() {
  const { loaderData } = useContext(context);
  return loaderData?.['$$caught'];
}

function ComponentData({ id, loaderData, actionData, children }) {
  let Component = children;

  if (loaderData?.$$caught || actionData?.$$caught) {
    Component = Component.type.CatchBoundary;
    return (
      <context.Provider value={{ id, loaderData, actionData }}>
        <Component />
      </context.Provider>
    );
  } else if (loaderData?.$$error || actionData?.$$error) {
    Component = Component.type.ErrorBoundary;
    return <Component error={loaderData.$$error ?? actionData?.$$error} />;
  }

  return (
    <context.Provider value={{ id, loaderData, actionData }}>
      {Component}
    </context.Provider>
  );
}

ComponentData.Params = function ({ params }) {
  const { id } = useContext(context);
  if (!id) {
    throw new Error('You must provide an id in <ComponentData/>');
  }
  return <input type="hidden" name="$$actionComponentId" value={id} />;
};

export default ComponentData;
